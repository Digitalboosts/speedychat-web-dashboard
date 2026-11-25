import React, { useCallback, useRef, useState } from 'react';
import {
  Box,
  Chip,
  Grid,
  Avatar,
  Container,
  IconButton,
  Stack,
  TextField,
  InputAdornment,
  Button,
  Typography,
} from '@mui/material';
import { aiAssistant } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';
import { JobItem } from '../job/job-item';
import { Iconify } from 'src/components/iconify';
import { Link } from 'react-router-dom';
import AuthModal from 'src/components/authModal/authModal';
import { useSelector } from 'react-redux';

export const AllAiAssistant = () => {
  const scrollContainerRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const { isAuth } = useSelector((store) => store.AuthReducer);

  const scroll = (scrollOffset) => {
    scrollContainerRef.current.scrollLeft += scrollOffset;
  };

  const handleSearch = useCallback((event) => {
    setSearchQuery(event.target.value.toLowerCase());
  }, []);

  const handleSelectCategory = (category) => {
    setSelectedCategory(category === 'all' ? null : category);
  };

  const filterAiAssistants = (list) => {
    return list.filter((item) => {
      const name = item.name ? item.name.toLowerCase() : '';
      const description = item.description ? item.description.toLowerCase() : '';
      if (!searchQuery) return true; // No search query, return true for all items
      return name.includes(searchQuery) || description.includes(searchQuery);
    });
  };

  const getFilteredList = () => {
    if (selectedCategory === null) {
      // Flatten the list of AI assistants from all categories and apply search filter
      const allAssistants = aiAssistant.flatMap((category) => category.list);
      return filterAiAssistants(allAssistants);
    } else {
      return filterAiAssistants(selectedCategory.list);
    }
  };

  const filteredList = getFilteredList();

  const handleButtonClick = () => {
    if (isAuth) {
      // Perform redirection or navigation
      window.location.href = '/all-files/ai-assistant'; // Or use React Router navigate
    } else {
      setAuthModalVisible(true);
    }
  };

  return (
    <DashboardContent>
      <Stack
        spacing={2}
        style={{display:'flex', flexDirection:'row', justifyContent:'space-between'}}
      >
        <TextField
          value={searchQuery}
          onChange={handleSearch}
          placeholder="Search..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            ),
          }}
          sx={{ width: '80%'}}
        />
        {/* component={Link} to="/all-files/ai-assistant" */}

        <Box
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '7px',
            cursor: 'pointer',
          }}
          title="Files"
          onClick={handleButtonClick}
        >
          <Iconify
            icon="solar:folder-with-files-bold-duotone"
            color="#42ccb4"
            width={30}
          />
          <Typography
            variant="body2"
            sx={{
              alignContent: 'center',
              fontSize: '10px',
              fontWeight: 'bold',
              textAlign: 'center',
            }}
          >
            All Files
          </Typography>
        </Box>
      </Stack>
      <Box display="flex" alignItems="center" mt={3}>
        <IconButton onClick={() => scroll(-100)}>
          <svg width="0.8em" height="0.8em" viewBox="0 0 14 14" fill="none">
            <path
              d="M9.90828 1.473C9.67463 1.23936 9.30698 1.22138 9.05272 1.41909L8.99166 1.473L3.80647 6.65819C3.57282 6.89184 3.55485 7.25949 3.75255 7.51375L3.80647 7.57481L8.99166 12.76C9.24478 13.0131 9.65516 13.0131 9.90828 12.76C10.1419 12.5263 10.1599 12.1587 9.9622 11.9044L9.90828 11.8434L5.1814 7.1165L9.90828 2.38962C10.1614 2.13651 10.1614 1.72612 9.90828 1.473Z"
              fill="currentColor"
            ></path>
            <path
              fillRule="evenodd"
              clip-rule="evenodd"
              d="M8.9755 1.33163L8.909 1.39035L3.72398 6.57569C3.44821 6.85146 3.42709 7.28524 3.66045 7.58536L3.66493 7.59112L3.72382 7.65746L8.90916 12.8425C9.20784 13.1412 9.69209 13.1412 9.99077 12.8425C10.2665 12.5667 10.2877 12.1329 10.0543 11.8328L10.0498 11.8271L9.99093 11.7607L5.34639 7.1165L9.99077 2.47212C10.2895 2.17344 10.2895 1.68919 9.99077 1.39051C9.71501 1.11474 9.28123 1.09362 8.98111 1.32698L8.9755 1.33163ZM9.90828 2.38962C10.1614 2.13651 10.1614 1.72612 9.90828 1.473C9.67463 1.23936 9.30698 1.22138 9.05272 1.41909L8.99166 1.473L3.80647 6.65819C3.57282 6.89184 3.55485 7.25949 3.75255 7.51375L3.80647 7.57481L8.99166 12.76C9.24478 13.0131 9.65516 13.0131 9.90828 12.76C10.1419 12.5263 10.1599 12.1587 9.9622 11.9044L9.90828 11.8434L5.1814 7.1165L9.90828 2.38962Z"
              fill="currentColor"
            ></path>
          </svg>
        </IconButton>
        <Box
          ref={scrollContainerRef}
          sx={{
            display: 'flex',
            overflow: 'auto',
            whiteSpace: 'nowrap',
            width: '100%',
            '&::-webkit-scrollbar': {
              display: 'none',
            } /* Hide scrollbar for Chrome, Safari, and Opera */,
            '-ms-overflow-style': 'none' /* Hide scrollbar for Internet Explorer and Edge */,
            'scrollbar-width': 'none' /* Hide scrollbar for Firefox */,
          }}
        >
          {/* Chip for All */}
          <Chip
            label="All"
            size="large"
            variant={selectedCategory === null ? 'filled' : 'outlined'}
            clickable
            onClick={() => handleSelectCategory('all')}
            sx={{ margin: '0 8px', border: '1.5px solid #42ccb4' }}
          />

          {aiAssistant.map((category) => (
            <Chip
              key={category.id}
              label={category.name}
              size="large"
              variant={selectedCategory === category ? 'filled' : 'outlined'}
              clickable
              onClick={() => handleSelectCategory(category)}
              // avatar={<Avatar>{category.icon}</Avatar>}
              sx={{ margin: '0 8px', border: '1.5px solid #42ccb4' }}
            />
          ))}
        </Box>
        <IconButton onClick={() => scroll(100)}>
          <svg width="0.8em" height="0.8em" viewBox="0 0 14 14" fill="none">
            <path
              d="M3.8065 1.473C4.04015 1.23936 4.4078 1.22138 4.66206 1.41909L4.72312 1.473L9.90831 6.65819C10.142 6.89184 10.1599 7.25949 9.96223 7.51375L9.90831 7.57481L4.72312 12.76C4.47001 13.0131 4.05962 13.0131 3.8065 12.76C3.57286 12.5263 3.55488 12.1587 3.75259 11.9044L3.8065 11.8434L8.53338 7.1165L3.8065 2.38962C3.55339 2.13651 3.55339 1.72612 3.8065 1.473Z"
              fill="currentColor"
            ></path>
            <path
              fillRule="evenodd"
              clip-rule="evenodd"
              d="M4.73929 1.33163L4.80578 1.39035L9.99081 6.57569C10.2666 6.85146 10.2877 7.28524 10.0543 7.58536L10.0499 7.59112L9.99096 7.65746L4.80562 12.8425C4.50694 13.1412 4.02269 13.1412 3.72401 12.8425C3.44824 12.5667 3.42712 12.1329 3.66048 11.8328L3.66496 11.8271L3.72385 11.7607L8.36829 7.1165L3.72369 2.47212C3.42517 2.17344 3.42517 1.68919 3.72369 1.39051C3.99946 1.11474 4.43324 1.09362 4.73336 1.32698L4.73929 1.33163ZM3.8065 2.38962L8.53338 7.1165L3.8065 11.8434C3.55488 12.1587 3.57286 12.5263 3.8065 12.76C4.05962 13.0131 4.47001 13.0131 4.72312 12.76L9.90831 7.57481C10.1599 7.25949 10.142 6.89184 9.90831 6.65819L4.72312 1.473C4.4078 1.22138 4.04015 1.23936 3.8065 1.473Z"
              fill="currentColor"
            ></path>
          </svg>
        </IconButton>
      </Box>

      <Container>
        <Box key={selectedCategory ? selectedCategory.id : 'all'} mb={4} mt={4}>
          <Grid container spacing={3}>
            {filteredList.map((job) => (
              <Grid item xs={12} sm={6} md={4} key={job.id}>
                <JobItem job={job} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
      />
    </DashboardContent>
  );
};
