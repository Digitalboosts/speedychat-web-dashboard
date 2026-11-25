import { LoadingButton } from '@mui/lab';
import { Stack } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import { Field, Form } from 'src/components/hook-form';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzhxZSlfPBqFFKtHTAYW4OBjSyVuHv-6_p4aZJ73C-8LQXuvxltc2qvKzB2_to6vo2M/exec';

export function FaqsForm() {
  const [formData, setFormData] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);

  const handleFieldChange = (fieldName, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: value,
    }));
  };

  useEffect(() => {
    const isValid = formData.name && formData.email && formData.phone && formData.subject && formData.msg;
    setIsFormValid(isValid);
  }, [formData]);

  const methods = useForm({
    mode: 'all',
  });

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit(async () => {
    const formDataToSend = new FormData();
    formDataToSend.append('name', formData.name);
    formDataToSend.append('phone', formData.phone);
    formDataToSend.append('subject', formData.subject);
    formDataToSend.append('message', formData.msg);
    formDataToSend.append('email', formData.email);

    try {
      const response = await fetch(SCRIPT_URL, { method: 'POST', body: formDataToSend });
      if (response.ok) {
        toast.success('Message sent successfully!');
        methods.reset();
        setFormData({});
      } else {
        toast.error('Error sending message. Please try again.');
      }
    } catch (error) {
      toast.error('Error sending message. Please try again later.');
    }
  });

  return (
    <div>
      <Typography variant="h4">{`Haven't found the right help?`}</Typography>

      <Box gap={3} display="flex" flexDirection="column" sx={{ my: 5 }}>
        <Form methods={methods} onSubmit={onSubmit} name="submit-to-google-sheet">
          <Stack spacing={3} sx={{ p: 3 }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Full name</Typography>
              <Field.Text
                value={formData.name || ''}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                name="name"
                placeholder="Full name"
              />
              <Typography variant="subtitle2">Enter Email</Typography>
              <Field.Text
                value={formData.email || ''}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                name="email"
                type={'email'}
                placeholder="Enter your email"
              />
              <Typography variant="subtitle2">Phone Number</Typography>
              <Field.Text
                value={formData.phone || ''}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                name="phone"
                placeholder="Phone Number"
              />
              <Typography variant="subtitle2">Select Subject</Typography>
              <Field.Select
                native
                name="subject"
                InputLabelProps={{ shrink: true }}
                value={formData.subject || ''}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
              >
                <optgroup key="" label="">
                  <option key="" value="">
                    Select
                  </option>
                  <option key="Payments" value="Payments">
                    Payments
                  </option>
                  <option key="Document Processing" value="Document Processing">
                    Document Processing
                  </option>
                  <option key="Writing Assistant" value="Writing Assistant">
                    Writing Assistant
                  </option>
                  <option key="Summarizer" value="Summarizer">
                    Summarizer
                  </option>
                  <option key="Image To Text" value="Image To Text">
                    Image To Text
                  </option>
                  <option key="PPT Generator" value="PPT Generator">
                    PPT Generator
                  </option>
                  <option key="Scanned PDF to Native PDF" value="Scanned PDF to Native PDF">
                    Scanned PDF to Native PDF
                  </option>
                </optgroup>
              </Field.Select>
              <Typography variant="subtitle2">Enter Message</Typography>
              <Field.Text
                multiline
                rows={4}
                value={formData.msg || ''}
                onChange={(e) => handleFieldChange('msg', e.target.value)}
                name="message"
                placeholder="Enter your message here"
              />
              <LoadingButton
                type="submit"
                variant="contained"
                size="large"
                loading={isSubmitting}
                fullWidth
                disabled={!isFormValid}
              >
                {'Submit'}
              </LoadingButton>
            </Stack>
          </Stack>
        </Form>
      </Box>
    </div>
  );
}
