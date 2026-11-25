import React, { useState } from 'react';
import { Box, TextField, Button, Chip, Stack, Typography, Card, CardContent, CardActions, Link, useTheme, CircularProgress, Slider, FormControlLabel, Switch } from '@mui/material';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { logger } from 'src/utils/logger';
const API_KEY = import.meta.env.VITE_API_BASE_URL;

const JobRecommendationPanel = ({ resumeData }) => {
    const { token } = useSelector((store) => store.AuthReducer);
    const theme = useTheme();
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [currentLocation, setCurrentLocation] = useState(null);
    const [searchRadius, setSearchRadius] = useState(25); // default 25km radius
    // Auto-fill from resumeData
    const defaultPosition = resumeData?.experience?.[0]?.position || '';
    const defaultCities = resumeData?.personalInformation?.address ? [resumeData.personalInformation.address] : [];
    const defaultSkills = Array.isArray(resumeData?.skills)
        ? resumeData.skills.flatMap(s => Array.isArray(s.keywords) ? s.keywords : [])
        : [];
    const [position, setPosition] = useState(defaultPosition);
    const [isRemote, setIsRemote] = useState(false);
    const [cities, setCities] = useState(defaultCities);
    const [cityInput, setCityInput] = useState('');
    const [skillInput, setSkillInput] = useState('');
    const [skills, setSkills] = useState(defaultSkills);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);
    const [expandedJobs, setExpandedJobs] = useState(new Set());
    logger.log("job page result:", result)
    const handleAddSkill = () => {
        if (skillInput.trim() && !skills.includes(skillInput.trim())) {
            setSkills([...skills, skillInput.trim()]);
            setSkillInput('');
        }
    };

    const handleDeleteSkill = (skillToDelete) => {
        setSkills(skills.filter((s) => s !== skillToDelete));
    };

    const MAX_CITIES = 3;
    
    const handleAddCity = () => {
        if (cityInput.trim() && !cities.includes(cityInput.trim()) && cities.length < MAX_CITIES) {
            setCities([...cities, cityInput.trim()]);
            setCityInput('');
        }
    };

    const handleDeleteCity = (cityToDelete) => {
        // If we're deleting the current location city, also clear the current location state
        if (currentLocation && cityToDelete === currentLocation.city) {
            setCurrentLocation(null);
        }
        setCities(cities.filter((c) => c !== cityToDelete));
    };

    const getCurrentLocation = () => {
        if (!navigator.geolocation) {
            logger.error('Geolocation is not supported by your browser');
            return;
        }

        setLoadingLocation(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    // Use OpenStreetMap Nominatim API for reverse geocoding (free and no API key required)
                    const response = await axios.get(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
                        {
                            headers: {
                                'Accept-Language': 'en' // Get results in English
                            }
                        }
                    );
                    
                    const location = response.data;
                    const city = location.address.city || 
                               location.address.town || 
                               location.address.village || 
                               location.address.suburb ||
                               location.address.county;
                    
                    if (city) {
                        setCurrentLocation({
                            city,
                            coordinates: { latitude, longitude }
                        });
                        if (!cities.includes(city)) {
                            setCities(prev => [...prev, city]);
                        }
                    }
                } catch (error) {
                    logger.error('Error fetching location details:', error);
                } finally {
                    setLoadingLocation(false);
                }
            },
            (error) => {
                logger.error('Error getting location:', error);
                setLoadingLocation(false);
            }
        );
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError(null);
        setResult(null);
        try {
            logger.log("Submitting:", position, cities, skills, currentLocation, searchRadius);
            const formData = new FormData();
            formData.append('position', position);
            formData.append('city', JSON.stringify(cities));
            formData.append('skills', JSON.stringify(skills));
            formData.append('work_from_home', isRemote);
            if (currentLocation?.coordinates) {
            //     formData.append('latitude', currentLocation.coordinates.latitude);
            //     formData.append('longitude', currentLocation.coordinates.longitude);
            //     formData.append('radius', searchRadius);
                formData.append('radius', searchRadius);
            }
            logger.log("formData", formData);
            const response = await axios.post(
                `${API_KEY}job/search/`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token?.access}`,
                    },
                }
            );
            logger.log("check filter jobs", response);
            setResult(response.data);
        } catch (err) {
            logger.log("error", err);
            setError('Failed to fetch job recommendations');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h6" fontWeight={600} mb={2}>Job Recommendation</Typography>
            <Stack spacing={2}>
                <Stack spacing={2}>
                    <TextField
                        label="Position"
                        value={position}
                        onChange={e => setPosition(e.target.value)}
                        fullWidth
                    />
                    <FormControlLabel
                        control={
                            <Switch
                                checked={isRemote}
                                onChange={(e) => setIsRemote(e.target.checked)}
                                color="primary"
                            />
                        }
                        label={
                            <Typography variant="body2" color="text.secondary">
                                Include Work from Home / Remote positions
                            </Typography>
                        }
                    />
                </Stack>
                <Stack spacing={1}>
                    <Stack spacing={1}>
                        <Stack direction="row" spacing={1} alignItems="flex-start">
                            <TextField
                                label="Add City"
                                value={cityInput}
                                onChange={e => setCityInput(e.target.value)}
                                onKeyDown={e => { 
                                    if (e.key === 'Enter') { 
                                        e.preventDefault(); 
                                        if (cities.length < MAX_CITIES) {
                                            handleAddCity(); 
                                        }
                                    } 
                                }}
                                size="small"
                                disabled={cities.length >= MAX_CITIES}
                                fullWidth
                                sx={{
                                    '& .MuiFormHelperText-root': {
                                        color: theme.palette.warning.main,
                                        marginLeft: 0,
                                        marginTop: 1
                                    }
                                }}
                                helperText={
                                    cities.length >= MAX_CITIES
                                        ? "Maximum limit of 3 cities reached. Remove a city to add a new one."
                                        : `You can add up to 3 cities (${MAX_CITIES - cities.length} remaining)`
                                }
                            />
                            <Button 
                                variant="contained" 
                                onClick={handleAddCity} 
                                sx={{ 
                                    minWidth: 100,
                                    height: 40, // Match the height of the TextField
                                    bgcolor: theme.palette.mode === 'dark' ? 'rgba(145, 158, 171, 0.24)' : '#f4f6f8',
                                    color: theme.palette.mode === 'dark' ? '#fff' : '#212b36',
                                    '&:hover': {
                                        bgcolor: theme.palette.mode === 'dark' ? 'rgba(145, 158, 171, 0.32)' : '#e0e3e7'
                                    }
                                }}
                                disabled={cities.length >= MAX_CITIES || !cityInput.trim()}
                            >
                                Add
                            </Button>
                        </Stack>
                    </Stack>
                    <Typography
                        variant="body2"
                        color="primary"
                        sx={{ 
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            '&:hover': { textDecoration: 'underline' }
                        }}
                        onClick={getCurrentLocation}
                    >
                        {loadingLocation ? (
                            <>
                                <CircularProgress size={16} />
                                Getting your current location...
                            </>
                        ) : (
                            'Or use your current location'
                        )}
                    </Typography>
                    {currentLocation && (
                        <Box sx={{ mt: 1 }}>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                Search radius from {currentLocation.city}:
                            </Typography>
                            <Stack direction="row" spacing={2} alignItems="center">
                                <Slider
                                    value={searchRadius}
                                    onChange={(_, newValue) => setSearchRadius(newValue)}
                                    min={5}
                                    max={100}
                                    step={5}
                                    valueLabelDisplay="auto"
                                    valueLabelFormat={value => `${value}km`}
                                    sx={{ flexGrow: 1 }}
                                />
                                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 60 }}>
                                    {searchRadius}km
                                </Typography>
                            </Stack>
                        </Box>
                    )}
                </Stack>
                <Stack direction="row" spacing={1}>
                    <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ maxWidth: '100%' }}>
                        {cities.map(city => (
                            <Chip
                                key={city}
                                label={city}
                                onDelete={() => handleDeleteCity(city)}
                                sx={{ 
                                    mb: 1,
                                    bgcolor: theme.palette.mode === 'dark' ? '#2065D1' : '#2065D1',
                                    color: '#fff',
                                    '& .MuiChip-deleteIcon': {
                                        color: '#fff',
                                        '&:hover': {
                                            color: '#fff',
                                            opacity: 0.8
                                        }
                                    }
                                }}
                            />
                        ))}
                    </Stack>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                    <TextField
                        label="Add Skill"
                        value={skillInput}
                        onChange={e => setSkillInput(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                        size="small"
                    />
                    <Button variant="contained" onClick={handleAddSkill} sx={{ minWidth: 100 }}>Add</Button>
                </Stack>
                <Stack direction="row" spacing={1}>
                    {/* Make chips wrap and stay within box */}
                    <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ maxWidth: '100%' }}>
                        {skills.map(skill => (
                            <Chip
                                key={skill}
                                label={skill}
                                onDelete={() => handleDeleteSkill(skill)}
                                color="secondary"
                                sx={{ mb: 1 }}
                            />
                        ))}
                    </Stack>
                </Stack>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSubmit}
                    disabled={loading || !position || cities.length === 0 || skills.length === 0}
                >
                    {loading ? 'Searching...' : 'Get Recommendations'}
                </Button>
                {error && <Typography color="error">{error}</Typography>}
                {/* Handle error response from API */}
                {result && result.error && (
                    <Box mt={2}>
                        <Typography color="error" variant="subtitle1" fontWeight={600}>
                            {result.error}
                        </Typography>
                    </Box>
                )}
                {result && Array.isArray(result) && result.length > 0 && (
                    <Box mt={2}>
                        <Typography variant="subtitle1" fontWeight={600} mb={2}>Job Results:</Typography>
                        <Stack spacing={2}>
                            {result.map((job, idx) => {
                                const jobKey = job.job_id || idx;
                                const isExpanded = expandedJobs.has(jobKey);
                                const handleToggleDesc = () => {
                                    setExpandedJobs(prev => {
                                        const newSet = new Set(prev);
                                        if (newSet.has(jobKey)) {
                                            newSet.delete(jobKey);
                                        } else {
                                            newSet.add(jobKey);
                                        }
                                        return newSet;
                                    });
                                };
                                return (
                                    <Card
                                        key={jobKey}
                                        variant="outlined"
                                        sx={{
                                            bgcolor: theme.palette.mode === 'dark' ? '#23272b' : '#f7f8fa',
                                            color: theme.palette.mode === 'dark' ? '#fff' : 'inherit',
                                            borderColor: theme.palette.mode === 'dark' ? '#444' : '#eee',
                                        }}
                                    >
                                        <CardContent sx={{
                                            color: theme.palette.mode === 'dark' ? '#fff' : 'inherit',
                                        }}>
                                            <Stack direction="row" spacing={2} alignItems="center" mb={1}>
                                                {job.employer_logo && (
                                                    <Box
                                                        component="img"
                                                        src={job.employer_logo}
                                                        alt={job.employer_name}
                                                        sx={{
                                                            width: 48,
                                                            height: 48,
                                                            borderRadius: 2,
                                                            objectFit: 'contain',
                                                            bgcolor: theme.palette.mode === 'dark' ? '#23272b' : '#fff',
                                                            border: theme.palette.mode === 'dark' ? '1px solid #444' : '1px solid #eee',
                                                        }}
                                                    />
                                                )}
                                                <Box>
                                                    <Typography variant="h6" fontWeight={600} gutterBottom>
                                                        {job.job_title}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {job.employer_name}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                Location: {job.job_location || job.job_city || 'N/A'}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                Type: {job.job_employment_type || 'N/A'}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                Experience: {job.experience || 'N/A'}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                Salary: {job.salary || 'Not specified'}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                Match: {job.match_percent ? `${job.match_percent}%` : 'N/A'}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                Skills Required: {Array.isArray(job.skill_required) ? job.skill_required.join(', ') : 'N/A'}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                Skills Matched: {Array.isArray(job.skills_matched) ? job.skills_matched.join(', ') : 'N/A'}
                                            </Typography>
                                            {!isExpanded && job.job_description && (
                                                <Button size="small" sx={{ mt: 1 }} onClick={handleToggleDesc}>
                                                    See More
                                                </Button>
                                            )}
                                            {isExpanded && job.job_description && (
                                                <>
                                                    <Typography variant="body2" sx={{ mt: 1, whiteSpace: 'pre-line' }}>
                                                        {job.job_description}
                                                    </Typography>
                                                    <Button size="small" sx={{ mt: 1 }} onClick={handleToggleDesc}>
                                                        See Less
                                                    </Button>
                                                </>
                                            )}
                                        </CardContent>
                                        <CardActions>
                                            <Box sx={{ width: '100%' }}>
                                                {/* Main action buttons in one row */}
                                                <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ mb: 1 }}>
                                                    {job.job_apply_link && (
                                                        <Button size="small" variant="contained" color="primary" href={job.job_apply_link} target="_blank" rel="noopener">Apply</Button>
                                                    )}
                                                    {job.employer_website && (
                                                        <Button size="small" variant="outlined" color="secondary" href={job.employer_website} target="_blank" rel="noopener">Company</Button>
                                                    )}
                                                    {job.job_google_link && (
                                                        <Button size="small" variant="text" color="info" href={job.job_google_link} target="_blank" rel="noopener">Google</Button>
                                                    )}
                                                </Stack>
                                                {/* Apply Links heading and vertical buttons */}
                                                {Array.isArray(job.apply_options) && job.apply_options.length > 0 && (
                                                    <Box>
                                                        <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 0.5 }}>Apply Links</Typography>
                                                        <Stack spacing={1}>
                                                            {job.apply_options.map((option, i) => (
                                                                <Button
                                                                    key={option.apply_link + i}
                                                                    size="small"
                                                                    variant={option.is_direct ? "contained" : "outlined"}
                                                                    color={option.is_direct ? "primary" : "secondary"}
                                                                    href={option.apply_link}
                                                                    target="_blank"
                                                                    rel="noopener"
                                                                >
                                                                    {option.publisher || option.apply_link}
                                                                </Button>
                                                            ))}
                                                        </Stack>
                                                    </Box>
                                                )}
                                            </Box>
                                        </CardActions>
                                    </Card>
                                );
                            })}
                        </Stack>
                    </Box>
                )}
            </Stack>
        </Box>
    );
};

export default JobRecommendationPanel;
