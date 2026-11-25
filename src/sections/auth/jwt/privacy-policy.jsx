import { Box, Container, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { gtPrivacyPolicyContent } from 'src/redux/authReducer/action';
import { AboutHero } from 'src/sections/about/about-hero';

const PrivacyPolicyContent = ({ header = true }) => {
  const { privacyContent } = useSelector((store) => store.AuthReducer);

  const [privacy, setPrivacy] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(gtPrivacyPolicyContent())
    setPrivacy(privacyContent)
  }, [privacyContent])

  return (
    <>
      <AboutHero tittle={"Privacy-Policy"}/>
    
    <Container >

      <Box style={{ overflowY: 'scroll', height: 'calc(100vh - 100px)' }} mt={8}>
        {privacy && privacy.length > 0 && privacy.map((item, index) => {
          {/* logger.log("itemssss",item); */ }
          switch (item?.type) {
            case 'heading':
              return (
                <Typography variant='h3' key={index} mt={2}>
                  {item?.text}
                </Typography>
              );
            case 'paragraph':
              return (
                <Typography variant='body1' key={index} mt={2}>
                  {item?.text}
                </Typography>
              );
            case 'subheading':
              return (
                <Typography variant='h3' key={index} mt={2}>
                  {item?.text}
                </Typography>
              );
            case 'bulletPoints':
              return (
                <ul key={index}>
                  {item.points?.map((point, i) => (
                    <li key={i}>
                      {point}
                    </li>
                  ))}
                </ul>
              );
            default:
              return null;
          }
        })}
      </Box>
    </Container>
    </>
  );
};

export default PrivacyPolicyContent;
