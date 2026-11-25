import React from 'react';
import { Box, Switch, FormControlLabel } from '@mui/material';

export default function ResumeSettingsPanel({ settings, onChange }) {
  return (
    <Box>
      <FormControlLabel
        control={
          <Switch
            checked={settings.showProfilePhoto}
            onChange={(_, checked) => onChange({ ...settings, showProfilePhoto: checked })}
            color="primary"
          />
        }
        label="Show Profile Picture"
        sx={{ mb: 2 }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showContact !== false}
            onChange={(_, checked) => onChange({ ...settings, showContact: checked })}
            color="primary"
          />
        }
        label="Show Contact Section"
        sx={{ mb: 2 }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showAboutMe !== false}
            onChange={(_, checked) => onChange({ ...settings, showAboutMe: checked })}
            color="primary"
          />
        }
        label="Show About Me Section"
        sx={{ mb: 2 }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showEducation !== false}
            onChange={(_, checked) => onChange({ ...settings, showEducation: checked })}
            color="primary"
          />
        }
        label="Show Education Section"
        sx={{ mb: 2 }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showSkills !== false}
            onChange={(_, checked) => onChange({ ...settings, showSkills: checked })}
            color="primary"
          />
        }
        label="Show Skills Section"
        sx={{ mb: 2 }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showWorkExperience !== false}
            onChange={(_, checked) => onChange({ ...settings, showWorkExperience: checked })}
            color="primary"
          />
        }
        label="Show Work Experience Section"
        sx={{ mb: 2 }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showReferences !== false}
            onChange={(_, checked) => onChange({ ...settings, showReferences: checked })}
            color="primary"
          />
        }
        label="Show References Section"
        sx={{ mb: 2 }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showSectionLines}
            onChange={(_, checked) => onChange({ ...settings, showSectionLines: checked })}
            color="primary"
          />
        }
        label="Show Horizontal Lines Between Sections"
        sx={{ mb: 2 }}
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showVerticalLines}
            onChange={(_, checked) => onChange({ ...settings, showVerticalLines: checked })}
            color="primary"
          />
        }
        label="Show Vertical Line Between Sidebar and Main"
      />
      <FormControlLabel
        control={
          <Switch
            checked={settings.showProjects !== false}
            onChange={(_, checked) => onChange({ ...settings, showProjects: checked })}
            color="primary"
          />
        }
        label="Show Projects Section"
        sx={{ mb: 2 }}
      />
    </Box>
  );
}
