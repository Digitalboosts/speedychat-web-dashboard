import React, { useCallback, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import gStore from '../../assets/image/gplay.jpg';
import aStore from '../../assets/image/itunes.jpg';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { paths } from 'src/routes/paths';
import AuthModal from '../authModal/authModal';
import { FileManagerNewFolderDialog } from 'src/sections/file-manager/file-manager-new-folder-dialog';
import { useBoolean } from 'src/hooks/use-boolean';
import { logger } from 'src/utils/logger';

const Topbar = () => {
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [folderName, setFolderName] = useState('');

  // Initialize time (e.g., 8 days, 15 hours, 39 Mins, 23 Sec)
  const initialTime = {
    days: 5,
    hours: 17,
    Mins: 41,
    Sec: 33,
  };

  const [time, setTime] = useState(initialTime);
  const { isAuth } = useSelector((store) => store.AuthReducer);
  const { activeSubscription } = useSelector((store) => store.AuthReducer);
  const navigate = useNavigate();

  useEffect(() => {
    // Reset timer to initial value on every page visit
    setTime(initialTime);

    // Countdown function
    const countdown = setInterval(() => {
      setTime((prevTime) => {
        const { days, hours, Mins, Sec } = prevTime;

        if (Sec > 0) return { ...prevTime, Sec: Sec - 1 };
        if (Mins > 0) return { ...prevTime, Mins: Mins - 1, Sec: 59 };
        if (hours > 0) return { ...prevTime, hours: hours - 1, Mins: 59, Sec: 59 };
        if (days > 0) return { ...prevTime, days: days - 1, hours: 23, Mins: 59, Sec: 59 };

        // Stop the timer when it reaches 0
        clearInterval(countdown);
        return { days: 0, hours: 0, Mins: 0, Sec: 0 };
      });
    }, 1000);

    // Cleanup interval on component unmount
    return () => clearInterval(countdown);
  }, []);

  const handelGetOffer = () => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }

    // If user has an active subscription, open top-up dialog; otherwise go to pricing
    if (activeSubscription && activeSubscription.is_active) {
      newFolder.onTrue();
    } else {
      navigate(paths.pricing || '/pricing');
    }
  };

  const newFolder = useBoolean();
  const handleChangeFolderName = useCallback((event) => {
    setFolderName(event.target.value);
  }, []);

  return (
    <Box
      border="none"
      backgroundColor="#7B3FE4"
      color="white"
      height="55px"
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      padding="0 20px"
      boxShadow="0px 4px 10px rgba(0, 0, 0, 0.1)"
      gap="100px"
    >
      {/* Wobble Animation CSS */}
      <style>
        {`
          @keyframes wobble {
            0% {
              transform: translateX(0);
            }
            15% {
              transform: translateX(-10px) rotate(-5deg);
            }
            30% {
              transform: translateX(10px) rotate(5deg);
            }
            45% {
              transform: translateX(-6px) rotate(-3deg);
            }
            60% {
              transform: translateX(6px) rotate(3deg);
            }
            75% {
              transform: translateX(-3px) rotate(-2deg);
            }
            100% {
              transform: translateX(0);
            }
          }

          .wobble-button {
            animation: wobble 1s infinite;
          }
        `}
      </style>


      <Box
        style={{
          width: '80%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '30px',
        }}
      >
        {/* Left side text */}
        <Box display="flex" alignItems="center" gap="10px">
          <span role="img" aria-label="rocket" style={{ fontSize: '30px' }}>
            ⏱️
          </span>

          <div style={{ fontWeight: '900' }}>Limited Deal</div>
        </Box>

        {/* Timer */}
        <Box display="flex" alignItems="center" gap="10px">
          {['days', 'hours', 'Mins', 'Sec'].map((unit, index) => (
            <Box
              key={index}
              style={{
                backgroundColor: '#fff',
                borderRadius: '9px',
                textAlign: 'center',
                height: '38px',
                width: '38px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <div style={{ color: '#7B3FE4', lineHeight: '1', fontWeight: '900' }}>
                {time[unit]}
              </div>
              <div style={{ fontSize: '10px', color: '#7B3FE4', lineHeight: '1' }}>
                {unit.charAt(0).toUpperCase() + unit.slice(1)}
              </div>
            </Box>
          ))}
        </Box>

        <div style={{ fontWeight: '900', color: '#ffff9f' }}>
          Summer Sale! Flat 100% cashback!
        </div>

        {/* Right side button */}
        <Box>
          <button
            className="wobble-button" // Assign class for the wobble animation
            style={{
              backgroundColor: 'yellow',
              color: '#1e1e1e',
              border: 'none',
              borderRadius: '20px',
              padding: '10px 20px',
              fontWeight: '900',
              cursor: 'pointer',
              boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
            }}
            onClick={handelGetOffer}
          >
            🚀 Get Offer
          </button>
        </Box>
      </Box>

      <Box style={{ width: '20%', display: 'flex', justifyContent: 'flex-end' }}>
        <Box style={{ display: 'flex', gap: '15px', padding: '0 5px' }}>
          <a
            href="https://play.google.com/store/apps/details?id=com.writingassistantapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={gStore} alt="Google Play" width='140px' style={{ borderRadius: '5px' }} />
          </a>

          <a
            href="https://apps.apple.com/in/app/speedychat-pdf-chat-ai-tools/id6670736743"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={aStore} alt="App Store" width='120px' style={{ borderRadius: '5px' }} />
          </a>
        </Box>
      </Box>

      <AuthModal
        heading="Login to continue"
        description="Log in or sign up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible} // Explicitly pass it here
      />

      <FileManagerNewFolderDialog
        newFolder={newFolder}
        open={newFolder.value}
        onClose={newFolder.onFalse}
        title="Top Up Credits"
        onCreate={() => {
          newFolder.onFalse();
          setFolderName('');
          // logger.info('CREATE NEW FOLDER', folderName);
        }}
        folderName={folderName}
        onChangeFolderName={handleChangeFolderName}
        credit
      />
    </Box>
  );
};

export default Topbar;
