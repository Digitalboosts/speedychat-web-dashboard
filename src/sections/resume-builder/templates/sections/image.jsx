import { IconButton, CircularProgress } from '@mui/material';
import React from 'react';
import { logger } from 'src/utils/logger';
import DeleteIcon from '@mui/icons-material/Delete';

const ImageSection = ({ imageUrl, firstName = '', lastName = '', sectionStyle, handleRemoveImage, uploading }) => {
  const firstLetter = firstName?.trim()?.charAt(0)?.toUpperCase() || '';
  const lastLetter = lastName?.trim()?.charAt(0)?.toUpperCase() || '';
  const initials = `${firstLetter}${lastLetter}`;

  const diameter =
    parseInt(sectionStyle?.width) ||
    parseInt(sectionStyle?.height) ||
    140;
  logger.log("uploading", uploading);
  return (
    <section
      style={{
        ...sectionStyle,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '50%',
        overflow: 'hidden',
        position: 'relative',
        width: diameter,
        height: diameter,
      }}
      className="profile-image-section"
    >
      {imageUrl ? (
        <div
          style={{
            position: 'relative',
            width: diameter,
            height: diameter,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          className="profile-image-wrapper"
        >
          <img
            src={imageUrl}
            alt="Profile"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '50%',
              display: 'block',
            }}
          />
          <IconButton
            size="small"
            onClick={handleRemoveImage}
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              background: '#fff',
              boxShadow: 1,
              zIndex: 2,
              opacity: 0,
              transition: 'opacity 0.2s',
              pointerEvents: 'auto',
            }}
            className="delete-profile-btn"
          >
            <DeleteIcon fontSize="small" color="error" />
          </IconButton>
          {/* overlay moved outside the image block so it appears for both image and initials fallback */}
          <style>
            {`
              .profile-image-wrapper:hover .delete-profile-btn {
                opacity: 1 !important;
              }
              .delete-profile-btn {
                opacity: 0;
              }
            `}
          </style>
        </div>
      ) : (
        <div
          style={{
            width: diameter,
            height: diameter,
            borderRadius: '50%',
            background: sectionStyle.primaryColor || '#8e44ad',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: diameter / 2,
            fontWeight: 600,
          }}
        >
          {initials}
        </div>
      )}

      {uploading && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.7)',
            zIndex: 9999,
            pointerEvents: 'none',
          }}
        >
          <CircularProgress size={40} />
        </div>
      )}
    </section>
  );
};

export default ImageSection;