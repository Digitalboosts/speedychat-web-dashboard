import React from 'react';
import AppleLogin from 'react-apple-login';
import axios from 'axios';
import { toast } from 'sonner';
import { Button } from '@mui/material';
import { logger } from 'src/utils/logger';

// Initialize Toast notifications

const AppleSignIn = () => {
  const handleAppleResponse = (response) => {
    // logger.log("AppleResponse", response);
    if (response.error) {
      // logger.error("Apple Login Error:", response.error);
      toast.error("Apple login failed. Please try again.");
    } else {
      // Replace '/auth' with your API endpoint to handle Apple login response
      axios
        .post("/auth", response)
        .then((res) => {
          // logger.log("Apple Login Success:", res.data);
          toast.success("Apple login successful!");
          // Perform your login success actions here
        })
        .catch((err) => {
          // logger.error("Error during Apple login:", err);
          toast.error("An error occurred during login. Please try again.");
        });
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <AppleLogin
        clientId="com.expedichat" // Replace with your Apple client ID
        redirectURI="/" // Replace with your Apple redirect URI
        usePopup={true} // Login in a popup window
        callback={handleAppleResponse} // Handle Apple response
        scope="email name" // Permissions to request from the user
        render={(props) => (
          <Button
            onClick={props.onClick}
            disabled={props.disabled}
            style={{
              backgroundColor: '#000',
              color: '#fff',
              padding: '10px 20px',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              cursor: 'pointer',
            }}
          >
            Continue with Apple
          </Button>
        )}
      />
    </div>
  )
};

export default AppleSignIn;
