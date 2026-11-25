import React, { useState } from 'react';
import { Image } from 'src/components/image';
import { Iconify } from '../iconify';
import { Box, TextField, Modal } from '@mui/material';
import { toast } from 'sonner';
import { logger } from 'src/utils/logger';

const AiImagePreviewer = ({ imageUrl, handleSave, sectionIndex, height, width }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [hover, setHover] = useState(false);
  const [inputValue, setInputValue] = useState(imageUrl);
  // logger.log("checking image url", imageUrl)


  return (
    <Box
      sx={{
        position: 'relative',
        width: width,
        height: height,
        // borderTopLeftRadius: '15px',
        // borderBottomLeftRadius: '15px',
        overflow: 'hidden',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Image */}
      <Image
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          // borderTopLeftRadius: '15px',
          // borderBottomLeftRadius: '15px',
        }}
        src={imageUrl}
      />

      {/* Overlay & Edit Button */}
      {hover && (
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Iconify
            icon="material-symbols:edit-square-rounded"
            width={30}
            sx={{ color: '#fff', cursor: 'pointer' }}
            onClick={() => setIsEditing(true)}
          />
        </Box>
      )}

      {/* Edit Modal */}
      <Modal open={isEditing} onClose={() => setIsEditing(false)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '10px',
            boxShadow: 24,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            width: '500px',
          }}
        >
          <TextField
            size="small"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter image URL"
            sx={{
              width: '100%',
              '& input': { fontSize: '12px' }, // Small text size
            }}
          />

          <Box
            sx={{
              fontSize: '18px',
              padding: '5px 10px',
              background: '#1e1e1e',
              borderRadius: '5px',
              cursor: 'pointer',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              ':hover': { background: 'green' },
            }}
            onClick={() => { handleSave(sectionIndex,inputValue,setIsEditing) }}
          >
            ✔
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default AiImagePreviewer;
