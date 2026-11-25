import React, { useState, useRef } from 'react';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import LinkIcon from '@mui/icons-material/Link';

const exec = (command, value = null) => {
  document.execCommand(command, false, value);
};


let savedSelection = null;

function saveSelection() {
  const sel = window.getSelection();
  if (sel.rangeCount > 0) {
    savedSelection = sel.getRangeAt(0);
  }
}

function restoreSelection() {
  if (savedSelection) {
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(savedSelection);
  }
}

export default function RichTextToolbar() {
  const [linkDropdownOpen, setLinkDropdownOpen] = useState(false);
  const [linkValue, setLinkValue] = useState('');
  const linkBtnRef = useRef();
  const inputRef = useRef();


  const handleLinkClick = () => {
    saveSelection(); // Save selection before opening dropdown
    setLinkDropdownOpen(true);
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 100);
  };

  const handleLinkInsert = (e) => {
    e.preventDefault();
    restoreSelection(); // Restore selection before inserting link
    if (linkValue) {
      exec('createLink', linkValue);
    }
    setLinkDropdownOpen(false);
    setLinkValue('');
  };


  const handleDropdownClose = () => {
    setLinkDropdownOpen(false);
    setLinkValue('');
  };

  // Calculate dropdown position below the link icon
  const getDropdownPosition = () => {
    if (!linkBtnRef.current) return { left: 0, top: 0 };
    const rect = linkBtnRef.current.getBoundingClientRect();
    return {
      left: rect.left,
      top: rect.bottom + 4,
      width: rect.width,
    };
  };

  const dropdownPos = getDropdownPosition();

  return (
    <div
      style={{
        background: 'rgba(245, 247, 250, 0.98)',
        borderRadius: 16,
        boxShadow: '0 4px 24px 0 rgba(22,216,156,0.10), 0 1.5px 6px 0 rgba(0,0,0,0.08)',
        display: 'flex',
        alignItems: 'center',
        padding: '8px 16px',
        gap: 2,
        border: '1.5px solid #e0e7ef',
        minWidth: 0,
        position: 'relative',
        zIndex: 2500,
      }}
      onMouseDown={e => e.preventDefault()}
    >
      <Tooltip title="Bold" arrow>
        <IconButton size="small" onClick={() => exec('bold')} sx={{ color: '#222' }}>
          <FormatBoldIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Underline" arrow>
        <IconButton size="small" onClick={() => exec('underline')} sx={{ color: '#222' }}>
          <FormatUnderlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Italic" arrow>
        <IconButton size="small" onClick={() => exec('italic')} sx={{ color: '#222' }}>
          <FormatItalicIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <span style={{ width: 1, height: 24, background: '#e0e7ef', margin: '0 8px' }} />
      <Tooltip title="Align Left" arrow>
        <IconButton size="small" onClick={() => exec('justifyLeft')} sx={{ color: '#222' }}>
          <FormatAlignLeftIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Align Center" arrow>
        <IconButton size="small" onClick={() => exec('justifyCenter')} sx={{ color: '#222' }}>
          <FormatAlignCenterIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Align Right" arrow>
        <IconButton size="small" onClick={() => exec('justifyRight')} sx={{ color: '#222' }}>
          <FormatAlignRightIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <span style={{ width: 1, height: 24, background: '#e0e7ef', margin: '0 8px' }} />
      <Tooltip title="Insert Link" arrow>
        <IconButton
          size="small"
          onClick={handleLinkClick}
          sx={{ color: '#222' }}
          ref={linkBtnRef}
        >
          <LinkIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      {linkDropdownOpen && (
        <ClickAwayListener onClickAway={handleDropdownClose}>
          <Box
            sx={{
              position: 'fixed',
              top: dropdownPos.top,
              left: dropdownPos.left,
              bgcolor: '#fff',
              border: '1px solid #e0e0e0',
              borderRadius: 1,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              zIndex: 3000,
              mt: 0.5,
              p: 2,
              minWidth: 260,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            <form
              onSubmit={handleLinkInsert}
              style={{ display: 'flex', gap: 8, alignItems: 'center', width: '100%' }}
            >
              <TextField
                inputRef={inputRef}
                size="small"
                label="Paste or type a link"
                variant="outlined"
                value={linkValue}
                onChange={e => setLinkValue(e.target.value)}
                sx={{ flex: 1 }}
                autoFocus
              />
              <Button
                type="submit"
                variant="contained"
                size="small"
                sx={{ minWidth: 0, px: 2, bgcolor: '#16d89c' }}
                disabled={!linkValue}
              >
                Insert
              </Button>
              <Button
                onClick={handleDropdownClose}
                color="inherit"
                variant="text"
                size="small"
                sx={{ minWidth: 0, px: 2 }}
              >
                Cancel
              </Button>
            </form>
          </Box>
        </ClickAwayListener>
      )}
    </div>
  );
}