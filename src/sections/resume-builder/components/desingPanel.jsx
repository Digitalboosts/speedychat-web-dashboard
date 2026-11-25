import React, { useState, useRef, useEffect } from 'react';
import { Box, Slider } from '@mui/material';
import { RgbColorPicker } from 'react-colorful';
import RichTextToolbar from './richTextToolbar';
import { logger } from 'src/utils/logger';

// Each color option is now an object with primary and secondary
export const colorOptions = [
  { primary: '#70bfffff', secondary: '#23395d' }, // blue
  { primary: '#19b1a7', secondary: '#0d5c5c' }, // teal
  { primary: '#ffb23eff', secondary: '#a31500' }, // orange
  { primary: '#f658eeff', secondary: '#4a1d4d' }, // purple
  { primary: '#333', secondary: '#00bcd4' }, // dark outer, cyan inner
  { primary: '#222a3b', secondary: '#4e6cf3' }, // navy outer, blue inner
];

const fontOptions = [
  { name: 'Rubik', desc: '', style: 'Rubik, sans-serif' },
  { name: 'Arimo', desc: 'Arial-like font', style: 'Arimo, sans-serif' },
  { name: 'Lato', desc: '', style: 'Lato, sans-serif' },
  { name: 'Raleway', desc: '', style: 'Raleway, sans-serif' },
  { name: 'Bitter', desc: '', style: 'Bitter, serif' },
  { name: 'Exo 2', desc: '', style: '"Exo 2", sans-serif' },
  { name: 'Chivo', desc: '', style: 'Chivo, sans-serif' },
  { name: 'Tinos', desc: 'Times New Roman-like font', style: 'Tinos, serif' },
  { name: 'Montserrat', desc: '', style: 'Montserrat, sans-serif' },
  { name: 'Oswald', desc: '', style: 'Oswald, sans-serif' },
  { name: 'Volkhov', desc: '', style: 'Volkhov, serif' },
  { name: 'Gelasio', desc: 'Georgia-like font', style: 'Gelasio, serif' },
];

export default function DesignPanel({ values, onChange }) {
  const defaultFont = fontOptions[0];
  const selectedFont = fontOptions.find((f) => f.style === values.fontStyle) || defaultFont;

  const [showCustomColor, setShowCustomColor] = useState(false);
  const [customPrimary, setCustomPrimary] = useState(colorOptions[0].primary);
  const [customSecondary, setCustomSecondary] = useState(colorOptions[0].secondary);
  const [customTab, setCustomTab] = useState('primary'); // 'primary' or 'secondary'

  // State for custom dropdown
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleFontSelect = (font) => {
    logger.log('Selected font:', font.name); // Debug
    onChange({ ...values, fontStyle: font.style });
    setIsDropdownOpen(false);
  };

  return (
    <Box>
      {/* PAGE MARGINS */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ fontWeight: 500, fontSize: 13, mb: 1 }}>
          PAGE MARGINS:{' '}
          {
            {
              1: 'EXTRA NARROW',
              2: 'NARROW',
              3: 'MEDIUM',
              4: 'WIDE',
              5: 'EXTRA WIDE',
            }[values.pageMargins]
          }
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ fontSize: 16, color: '#444', fontWeight: 700, minWidth: 18 }}>–</Box>
          <Slider
            value={values.pageMargins}
            min={1}
            max={5}
            step={1}
            marks={[
              { value: 1, label: '' },
              { value: 2, label: '' },
              { value: 3, label: '' },
              { value: 4, label: '' },
              { value: 5, label: '' },
            ]}
            onChange={(_, v) => onChange({ ...values, pageMargins: v })}
            sx={{
              flex: 1,
              color: '#49445b',
              mx: 1,
              '& .MuiSlider-thumb': {
                width: 22,
                height: 22,
                bgcolor: '#16d89c',
                border: '2px solid #fff',
              },
              '& .MuiSlider-rail': {
                bgcolor: '#49445b',
                opacity: 0.25,
                height: 6,
              },
              '& .MuiSlider-track': {
                bgcolor: '#49445b',
                height: 6,
              },
            }}
          />
          <Box sx={{ fontSize: 16, color: '#444', fontWeight: 700, minWidth: 18 }}>+</Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5, px: 1 }}>
          <Box sx={{ fontSize: 11, color: '#888' }}>Narrow</Box>
          <Box sx={{ fontSize: 11, color: '#888' }}></Box>
          <Box sx={{ fontSize: 11, color: '#888' }}></Box>
          <Box sx={{ fontSize: 11, color: '#888' }}></Box>
          <Box sx={{ fontSize: 11, color: '#888' }}>Wide</Box>
        </Box>
      </Box>
      {/* SECTION SPACING */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ fontWeight: 500, fontSize: 13, mb: 1 }}>
          SECTION SPACING:{' '}
          {
            {
              1: '1',
              2: '2',
              3: '3',
              4: '4',
              5: '5',
            }[values.sectionSpacing]
          }
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ fontSize: 16, color: '#444', fontWeight: 700, minWidth: 18 }}>–</Box>
          <Slider
            value={values.sectionSpacing}
            min={1}
            max={5}
            step={1}
            marks={[
              { value: 1, label: '' },
              { value: 2, label: '' },
              { value: 3, label: '' },
              { value: 4, label: '' },
              { value: 5, label: '' },
            ]}
            onChange={(_, v) => onChange({ ...values, sectionSpacing: v })}
            sx={{
              flex: 1,
              color: '#49445b',
              mx: 1,
              '& .MuiSlider-thumb': {
                width: 22,
                height: 22,
                bgcolor: '#16d89c',
                border: '2px solid #fff',
              },
              '& .MuiSlider-rail': {
                bgcolor: '#49445b',
                opacity: 0.25,
                height: 6,
              },
              '& .MuiSlider-track': {
                bgcolor: '#49445b',
                height: 6,
              },
            }}
          />
          <Box sx={{ fontSize: 16, color: '#444', fontWeight: 700, minWidth: 18 }}>+</Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5, px: 1 }}>
          <Box sx={{ fontSize: 11, color: '#888' }}>Compact</Box>
          <Box sx={{ fontSize: 11, color: '#888' }}></Box>
          <Box sx={{ fontSize: 11, color: '#888' }}></Box>
          <Box sx={{ fontSize: 11, color: '#888' }}></Box>
          <Box sx={{ fontSize: 11, color: '#888' }}>More space</Box>
        </Box>
      </Box>
      {/* COLORS */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ fontWeight: 500, fontSize: 13, mb: 1 }}>COLORS</Box>
        <Box sx={{ display: 'flex', gap: 2, mb: 1, flexWrap: 'wrap', alignItems: 'center' }}>
          {colorOptions.concat(values.customColors || []).map((color, idx) => (
            <Box
              key={color.primary + color.secondary + idx}
              sx={{ position: 'relative', display: 'flex', alignItems: 'center' }}
            >
              {/* ...swatch code... */}
              <Box
                onClick={() => onChange({ ...values, color: color })}
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  bgcolor: color.primary,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  outlineOffset: 2,
                  border:
                    values.color?.primary === color.primary &&
                    values.color?.secondary === color.secondary
                      ? '2px solid #16d89c'
                      : '2px solid transparent',
                  transition: 'border 0.2s',
                }}
              >
                <Box
                  sx={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    bgcolor: color.secondary,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {values.color?.primary === color.primary &&
                    values.color?.secondary === color.secondary && (
                      <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                        <path
                          d="M5 10.5L9 14.5L15 7.5"
                          stroke="#fff"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                </Box>
              </Box>
              {/* Show cross for custom colors only */}
              {idx >= colorOptions.length && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: -8,
                    right: -8,
                    width: 20,
                    height: 20,
                    bgcolor: '#fff',
                    borderRadius: '50%',
                    color: '#888',
                    fontWeight: 700,
                    fontSize: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    border: '1px solid #eee',
                    zIndex: 2,
                  }}
                  onClick={() => {
                    const newColors = (values.customColors || []).filter(
                      (c, i) => i !== idx - colorOptions.length
                    );
                    onChange({ ...values, customColors: newColors });
                  }}
                >
                  ×
                </Box>
              )}
            </Box>
          ))}
          {/* Add button right after the last swatch, in the same row */}
          <Box
            onClick={() => setShowCustomColor(true)}
            sx={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              bgcolor: '#16d89c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(22,216,156,0.15)',
              transition: 'background 0.2s',
              ml: '2px',
              '&:hover': {
                bgcolor: '#13b784',
              },
            }}
            title="Add custom color"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="11" r="11" fill="none" />
              <path d="M11 6V16" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M6 11H16" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </Box>
        </Box>

        {showCustomColor && (
          <Box
            sx={{
              bgcolor: '#e9eef6',
              borderRadius: 2,
              p: 2,
              mt: 1,
              mb: 2,
              position: 'relative',
            }}
          >
            {/* Close (X) Button */}
            <Box
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                cursor: 'pointer',
                color: '#888',
                fontSize: 22,
                fontWeight: 700,
              }}
              onClick={() => setShowCustomColor(false)}
            >
              ×
            </Box>
            {/* Label */}
            <Box sx={{ fontWeight: 600, fontSize: 15, mb: 2 }}>
              CUSTOM COLOR PICKER
            </Box>
            {/* Tabs for Primary/Secondary */}
            <Box sx={{ display: 'flex', mb: 2, gap: 1 }}>
              <Box
                onClick={() => setCustomTab('primary')}
                sx={{
                  flex: 1,
                  py: 1,
                  textAlign: 'center',
                  borderRadius: 1,
                  fontWeight: 600,
                  cursor: 'pointer',
                  bgcolor: customTab === 'primary' ? '#fff' : 'transparent',
                  color: customTab === 'primary' ? '#222' : '#888',
                  border:
                    customTab === 'primary' ? '1.5px solid #16d89c' : '1.5px solid transparent',
                  transition: 'all 0.2s',
                }}
              >
                Primary
              </Box>
              <Box
                onClick={() => setCustomTab('secondary')}
                sx={{
                  flex: 1,
                  py: 1,
                  textAlign: 'center',
                  borderRadius: 1,
                  fontWeight: 600,
                  cursor: 'pointer',
                  bgcolor: customTab === 'secondary' ? '#fff' : 'transparent',
                  color: customTab === 'secondary' ? '#222' : '#888',
                  border:
                    customTab === 'secondary' ? '1.5px solid #16d89c' : '1.5px solid transparent',
                  transition: 'all 0.2s',
                }}
              >
                Secondary
              </Box>
            </Box>
            {/* Show color picker for selected tab only */}
            <Box sx={{ mb: 2 }}>
              {customTab === 'primary' && (
                <RgbColorPicker
                  color={{
                    r: parseInt(customPrimary.slice(1, 3), 16),
                    g: parseInt(customPrimary.slice(3, 5), 16),
                    b: parseInt(customPrimary.slice(5, 7), 16),
                  }}
                  onChange={(color) => {
                    const hex = `#${((1 << 24) + (color.r << 16) + (color.g << 8) + color.b)
                      .toString(16)
                      .slice(1)}`;
                    setCustomPrimary(hex);
                  }}
                  style={{ width: '100%', height: 180, margin: '0 auto' }}
                />
              )}
              {customTab === 'secondary' && (
                <RgbColorPicker
                  color={{
                    r: parseInt(customSecondary.slice(1, 3), 16),
                    g: parseInt(customSecondary.slice(3, 5), 16),
                    b: parseInt(customSecondary.slice(5, 7), 16),
                  }}
                  onChange={(color) => {
                    const hex = `#${((1 << 24) + (color.r << 16) + (color.g << 8) + color.b)
                      .toString(16)
                      .slice(1)}`;
                    setCustomSecondary(hex);
                  }}
                  style={{ width: '100%', height: 180, margin: '0 auto' }}
                />
              )}
            </Box>
            {/* Save Button */}
            <button
              style={{
                width: '100%',
                background: '#16d89c',
                color: '#fff',
                border: 'none',
                borderRadius: 8,
                padding: '10px 0',
                fontWeight: 600,
                fontSize: 16,
                cursor: 'pointer',
              }}
              disabled={!customPrimary || !customSecondary}
              onClick={() => {
                onChange({
                  ...values,
                  color: { primary: customPrimary, secondary: customSecondary },
                  customColors: [
                    ...(values.customColors || []),
                    { primary: customPrimary, secondary: customSecondary },
                  ],
                });
                setShowCustomColor(false);
              }}
            >
              Save Color
            </button>
          </Box>
        )}

        {/* <Box
          sx={{
            color: '#7c3aed',
            fontWeight: 500,
            fontSize: 14,
            cursor: 'pointer',
            textDecoration: 'underline',
            mb: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
          onClick={() => setShowCustomColor(true)}
        >
          Use custom color
        </Box> */}
      </Box>
      {/* FONT STYLE */}
      {/* <Box sx={{ mb: 3 }} ref={dropdownRef}>
        <Box sx={{ fontWeight: 500, fontSize: 13, mb: 1, color: '#222' }}>FONT STYLE</Box>
        <Box>
          <Box
            onClick={toggleDropdown}
            sx={{
              width: 180,
              bgcolor: '#fafbfc',
              borderRadius: 1,
              fontWeight: 500,
              fontSize: 13,
              padding: '8px 12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              border: '1px solid #e0e0e0',
              color: '#16d89c',
            }}
          >
            <span style={{ fontFamily: selectedFont.style, fontWeight: 600 }}>
              {selectedFont.name}
            </span>
            <Box sx={{ fontSize: 12, color: '#888' }}>▼</Box>
          </Box>
          {isDropdownOpen && (
            <Box
              sx={{
                position: 'absolute',
                top: 170,
                width: 180,
                maxHeight: 500,
                overflowY: 'auto',
                bgcolor: '#fff',
                border: '1px solid #e0e0e0',
                borderRadius: 1,
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                zIndex: 2000,
                mt: 0.5,
              }}
            >
              {fontOptions.map((font) => (
                <Box
                  key={font.name}
                  onClick={() => handleFontSelect(font)}
                  sx={{
                    padding: '8px 12px',
                    cursor: 'pointer',
                    fontFamily: font.style,
                    fontWeight: values.fontStyle === font.style ? 700 : 400,
                    color: values.fontStyle === font.style ? '#16d89c' : '#222',
                    fontSize: 13,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    '&:hover': {
                      bgcolor: '#f5f5f5',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {font.name}
                    {values.fontStyle === font.style && (
                      <span style={{ color: '#16d89c', marginLeft: 8 }}>✔</span>
                    )}
                  </Box>
                  {font.desc && (
                    <Box sx={{ fontSize: 12, color: '#888', marginLeft: 2 }}>{font.desc}</Box>
                  )}
                </Box>
              ))}
            </Box>
          )}
        </Box>
      </Box> */}
      {/* TEXT FORMATTING
      <Box sx={{ fontWeight: 500, fontSize: 13, mb: 1, color: '#222' }}>TEXT FORMATTING</Box>
      <Box sx={{ mb: 3 }}>
        <RichTextToolbar />
      </Box> */}

      {/* FONT SIZE */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ fontWeight: 500, fontSize: 13, mb: 1 }}>
          FONT SIZE:{' '}
          {
            {
              1: 'EXTRA SMALL',
              2: 'SMALL',
              3: 'MEDIUM',
              4: 'LARGE',
              5: 'EXTRA LARGE',
            }[values.fontSize]
          }
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ fontSize: 16, color: '#444', fontWeight: 700, minWidth: 18 }}>–</Box>
          <Box sx={{ fontSize: 16, color: '#888', fontWeight: 700, minWidth: 18, ml: 0.5 }}>A</Box>
          <Slider
            value={values.fontSize}
            min={1}
            max={5}
            step={1}
            marks={[
              { value: 1, label: '' },
              { value: 2, label: '' },
              { value: 3, label: '' },
              { value: 4, label: '' },
              { value: 5, label: '' },
            ]}
            onChange={(_, v) => onChange({ ...values, fontSize: v })}
            sx={{
              flex: 1,
              color: '#49445b',
              mx: 1,
              '& .MuiSlider-thumb': {
                width: 22,
                height: 22,
                bgcolor: '#16d89c',
                border: '2px solid #fff',
              },
              '& .MuiSlider-rail': {
                bgcolor: '#49445b',
                opacity: 0.25,
                height: 6,
              },
              '& .MuiSlider-track': {
                bgcolor: '#49445b',
                height: 6,
              },
            }}
          />
          <Box sx={{ fontSize: 24, color: '#888', fontWeight: 700, minWidth: 24, mr: 0.5 }}>A</Box>
          <Box sx={{ fontSize: 16, color: '#444', fontWeight: 700, minWidth: 18 }}>+</Box>
        </Box>
        {/* Optional: Show labels under the slider */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5, px: 7.5 }}>
          <Box sx={{ fontSize: 11, color: '#888' }}>XS</Box>
          <Box sx={{ fontSize: 11, color: '#888' }}>S</Box>
          <Box sx={{ fontSize: 11, color: '#888' }}>M</Box>
          <Box sx={{ fontSize: 11, color: '#888' }}>L</Box>
          <Box sx={{ fontSize: 11, color: '#888' }}>XL</Box>
        </Box>
      </Box>

      {/* COLUMN LAYOUT */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ fontWeight: 500, fontSize: 13, mb: 1 }}>COLUMN LAYOUT</Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 1 }}>
          {[1, 2, 3, 4].map((layout) => (
            <Box
              key={layout}
              sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <Box
                onClick={() => onChange({ ...values, columnLayout: layout })}
                sx={{
                  border:
                    values.columnLayout === layout ? '2px solid #16d89c' : '2px solid #e0e0e0',
                  borderRadius: 1,
                  background: '#fff',
                  cursor: 'pointer',
                  width: 48,
                  height: 48,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow:
                    values.columnLayout === layout ? '0 2px 8px rgba(22,216,156,0.10)' : 'none',
                  transition: 'border 0.2s, box-shadow 0.2s',
                  position: 'relative',
                }}
              >
                {/* Layout preview rectangles */}
                {layout === 1 && (
                  <Box sx={{ width: 24, height: 28, display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 4,
                        height: 28,
                        bgcolor: '#bcd2e8',
                        borderRadius: 0.1,
                        mr: '2px',
                      }}
                    />
                    <Box
                      sx={{
                        width: 16,
                        height: 28,
                        bgcolor: '#e6eef7',
                        borderRadius: 0.1,
                      }}
                    />
                  </Box>
                )}
                {layout === 2 && (
                  <Box sx={{ width: 24, height: 28, display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 14,
                        height: 28,
                        bgcolor: '#16d89c',
                        borderRadius: 0.1,
                        mr: '2px',
                      }}
                    />
                    <Box
                      sx={{
                        width: 10,
                        height: 28,
                        bgcolor: '#e6eef7',
                        borderRadius: 0.1,
                      }}
                    />
                  </Box>
                )}
                {layout === 3 && (
                  <Box sx={{ width: 24, height: 28, display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 10,
                        height: 28,
                        bgcolor: '#16d89c',
                        borderRadius: 0.1,
                        mr: '2px',
                      }}
                    />
                    <Box
                      sx={{
                        width: 12,
                        height: 28,
                        bgcolor: '#e6eef7',
                        borderRadius: 0.1,
                      }}
                    />
                  </Box>
                )}
                {layout === 4 && (
                  <Box sx={{ width: 24, height: 28, display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 6,
                        height: 28,
                        bgcolor: '#bcd2e8',
                        borderRadius: 0.1,
                        mr: '2px',
                      }}
                    />
                    <Box
                      sx={{
                        width: 10,
                        height: 28,
                        bgcolor: '#bcd2e8',
                        borderRadius: 0.1,
                      }}
                    />
                  </Box>
                )}
              </Box>
              {/* Number below the box, with gap */}
              <Box
                sx={{
                  fontSize: 13,
                  color: '#888',
                  fontWeight: 500,
                  textAlign: 'center',
                  width: '100%',
                  mt: 1, // margin-top for gap
                  letterSpacing: 0.5,
                }}
              >
                {layout}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
