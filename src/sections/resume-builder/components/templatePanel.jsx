import { Box } from '@mui/material';
import { useResumeData } from '../context/ResumeContext'; // Import your context

export default function TemplatePanel({ selectedTemplate, onSelectTemplate }) {
  const { setSelectedSection, setResumeData } = useResumeData(); // Add any other resets needed

  // Template data for mapping
  const templateList = [
    { key: 0, name: 'Template 1', img: '/assets/template1.png' },
    { key: 1, name: 'Template 2', img: '/assets/template2.png' },
    { key: 2, name: 'Template 3', img: '/assets/template3.webp' },
    { key: 3, name: 'Template 4', img: '/assets/template4.png' },
    { key: 4, name: 'Template 5', img: '/assets/template5.webp' },
    { key: 5, name: 'Template 6', img: '/assets/template6.webp' },
    { key: 6, name: 'Template 7', img: '/assets/template7.webp' },
    { key: 7, name: 'Template 8', img: '/assets/template8.webp' },
    { key: 8, name: 'Template 9', img: '/assets/template9.webp' },
    { key: 9, name: 'Template 10', img: '/assets/template10.webp' },
  ];

  // Handler to reset states and switch template
  const handleSelectTemplate = (tplKey) => {
    setSelectedSection(null); // Reset selection
    // Optionally reset other context states here (e.g., settings toggles)
    // setResumeData(prev => ({ ...prev })); // If you want to reset more
    onSelectTemplate(tplKey);
  };

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr', gap: 2, justifyItems: 'center' }}>
      {templateList.map((tpl) => (
        <Box
          key={tpl.key}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            cursor: 'pointer',
            border: tpl.key === selectedTemplate ? '2px solid #7c3aed' : '2px solid transparent',
            borderRadius: 2,
            p: 1,
            width: '100%',
            maxWidth: { xs: '92%', sm: 280, md: 360 },
            transition: 'border 0.2s',
          }}
          onClick={() => {
            onSelectTemplate(tpl.key)
            console.log('Template selected:', tpl.key);
          }}
        >
          <Box
            component="img"
            src={tpl.img}
            alt={tpl.name}
            sx={{
              width: { xs: '100%', sm: 260, md: 300 },
              height: 'auto',
              objectFit: 'cover',
              borderRadius: 1,
              border: '1.5px solid #e5e7eb',
              mb: 1,
              boxShadow: 1,
              bgcolor: '#fafbfc',
            }}
          />
          <Box sx={{ fontSize: 14, fontWeight: 500, mb: 1 }}>{tpl.name}</Box>
        </Box>
      ))}
    </Box>
  );
}
