import React, { useEffect } from 'react';

import { Box, Typography } from '@mui/material';

import { TONE, LANGUAGE } from 'src/_mock';

import { Field } from '../hook-form';


export const SelectField = ({ setFormData, formData, showTone, showLanguage }) => {
  useEffect(() => {
    if (showLanguage && !formData.language) {
      setFormData((prevData) => ({
        ...prevData,
        language: 'English', // Default language
      }));
    }
  }, []);

  const onInputChange = (fieldName, value) => {
    setFormData(prevData => ({
      ...prevData,
      [fieldName]: value,
    }));
  };

  const handlFieldChange = (fieldName, value) => {
    onInputChange(fieldName, value);
  };
  return (
    <>
      <Typography variant="subtitle2">⚙️ More Settings</Typography>
      <Box display='flex' gap={4} border='1px solid #ccc' borderRadius='8px' padding='1rem'>
        {showTone && (
          <Field.Select
            native
            name="tone"
            label="Tone"
            InputLabelProps={{ shrink: true }}
            value={formData.tone || ''}
            rules={{ required: 'This field is required' }}
            onChange={(e) => handlFieldChange('tone', e.target.value)}
          >
            {TONE.map((category) => (
              <optgroup key={category.group} label={category.group}>
                {category.classify.map((classify) => (
                  <option key={classify} value={classify}>
                    {classify}
                  </option>
                ))}
              </optgroup>
            ))}
          </Field.Select>
        )}
        {showLanguage && (
          <Field.Select
            native
            name="language"
            label="Language"
            InputLabelProps={{ shrink: true }}
            value={formData.language || ''}
            required
            onChange={(e) => handlFieldChange('language', e.target.value)}
          >
            {LANGUAGE.map((category) => (
              <optgroup key={category.group} label={category.group}>
                {category.classify.map((classify) => (
                  <option key={classify} value={classify}>
                    {classify}
                  </option>
                ))}
              </optgroup>
            ))}
          </Field.Select>
        )}
      </Box>
    </>
  );
};
