import { Box } from '@mui/material';
import { useResumeData } from '../context/ResumeContext'; // Import your context

export default function TemplatePanel({ selectedTemplate, onSelectTemplate }) {
  const { setSelectedSection, setResumeData } = useResumeData(); // Add any other resets needed

  // Template data for mapping
  const templateList = [
    { key: 0, name: 'Template 1', img: '/assets/template1.png' },
    { key: 1, name: 'Template 2', img: '/assets/template2.png' },
  ];

  // Handler to reset states and switch template
  const handleSelectTemplate = (tplKey) => {
    setSelectedSection(null); // Reset selection
    // Optionally reset other context states here (e.g., settings toggles)
    // setResumeData(prev => ({ ...prev })); // If you want to reset more
    onSelectTemplate(tplKey);
  };

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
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
            transition: 'border 0.2s',
          }}
          onClick={() => onSelectTemplate(tpl.key)}
        >
          <Box
            component="img"
            src={tpl.img}
            alt={tpl.name}
            sx={{
              width: 140,
              height: 189,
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
