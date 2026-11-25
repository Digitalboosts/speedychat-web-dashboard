import React, { useRef, useState } from 'react';
import { Box, IconButton, Modal, Button, Slider } from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import Cropper from 'react-easy-crop';

function getCroppedImg(imageSrc, crop, zoom, aspect) {
  return new Promise((resolve) => {
    const image = new window.Image();
    image.src = imageSrc;
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = image.naturalWidth / image.width;
      canvas.width = crop.width * scale;
      canvas.height = crop.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(
        image,
        crop.x * scale,
        crop.y * scale,
        crop.width * scale,
        crop.height * scale,
        0,
        0,
        crop.width * scale,
        crop.height * scale
      );
      resolve(canvas.toDataURL('image/jpeg'));
    };
  });
}

export default function UploadPhoto({
  value,
  onChange,
  size = 135,
  border = '4px solid #fff',
  style = {},
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const inputRef = useRef();

  const handleFileChange = async (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setImageSrc(reader.result);
        setModalOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCropComplete = (_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleSave = async () => {
    const croppedImg = await getCroppedImg(imageSrc, croppedAreaPixels, zoom, 1);
    onChange(croppedImg);
    setModalOpen(false);
    setImageSrc(null);
  };

  // Show overlay on hover
  const [hover, setHover] = useState(false);

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          width: size,
          height: size,
          borderRadius: '50%',
          overflow: 'hidden',
          border,
          cursor: 'pointer',
          mb: '15px',
          ...style,
        }}
        onClick={() => inputRef.current && inputRef.current.click()}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <img
          src={value}
          alt="avatar"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: value ? 'block' : 'none',
          }}
        />
        {!value && (
          <Box
            sx={{
              width: '100%',
              height: '100%',
              bgcolor: '#e0e0e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              color: '#888',
            }}
          >
            <PhotoCameraIcon fontSize="inherit" />
          </Box>
        )}
        {/* Overlay with camera icon on hover */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            bgcolor: hover ? 'rgba(0,0,0,0.35)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: hover ? 1 : 0,
            transition: 'opacity 0.2s, background 0.2s',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          <PhotoCameraIcon sx={{ color: '#fff', fontSize: 40 }} />
        </Box>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFileChange}
          title="Upload photo"
        />
      </Box>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: '#fff',
            p: 3,
            borderRadius: 2,
            boxShadow: 24,
            width: 350,
            maxWidth: '90vw',
            outline: 'none',
          }}
        >
          <Box sx={{ position: 'relative', width: '100%', height: 250, bgcolor: '#222' }}>
            {imageSrc && (
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="sqaure"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={handleCropComplete}
              />
            )}
          </Box>
          <Box sx={{ mt: 2 }}>
            <Slider
              value={zoom}
              min={1}
              max={3}
              step={0.01}
              onChange={(_, v) => setZoom(v)}
              aria-label="Zoom"
            />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2 }}>
            <Button onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="contained" onClick={handleSave}>
              Save
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
}
