import { AboutHero } from '../about-hero';
import { AboutWhat } from '../about-what';
import { AboutTeam } from '../about-team';
import { AboutVision } from '../about-vision';
import { AboutTestimonials } from '../about-testimonials';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Container, List, ListItem, Paper, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { varFade } from 'src/components/animate';
import { m } from 'framer-motion';
import { gtAboutUsContent } from 'src/redux/authReducer/action';

// ----------------------------------------------------------------------

export function AboutView() {
  const dispatch = useDispatch();
  const { aboutContent } = useSelector((store) => store.AuthReducer);
  const [about, setAbout] = useState([]);
  useEffect(() => {
    dispatch(gtAboutUsContent())
    setAbout(aboutContent?.data)
  }, [aboutContent])


  return (
    <>
      <AboutHero tittle={"T&C"} />
      <Container sx={{ mb: 5 }}>

        <Box mt={10} >
          {about && about[0]?.content?.items && about[0].content.items.map((item, index) => {
            switch (item.type) {
              case 'heading':
                return (
                  <m.div variants={varFade().inUp}>
                    <Typography variant="h4" key={index} mt={2}>
                      {item.text}
                    </Typography>
                  </m.div>
                );
              case 'paragraph':
                return (
                  <m.div variants={varFade().inUp}>

                    <Typography variant="body1" key={index} mt={2}>
                      {item.text}
                    </Typography>
                  </m.div>
                );
              case 'subheading':
                return (
                  <Typography variant="h6" key={index} mt={2}>
                    {item.text}
                  </Typography>
                );
              case 'bulletPoints':
                return (
                  <List key={index} mt={2}>
                    {item.points.map((point, i) => (
                      <ListItem key={i} >
                        {'\u2022'} {point}
                      </ListItem>
                    ))}
                  </List>
                );
              default:
                return null;
            }
          })}
         
        </Box>

      </Container>
      {/* <AboutWhat /> */}

      <AboutVision />

      {/* <AboutTeam /> */}

      {/* <AboutTestimonials /> */}
    </>
  );
}
