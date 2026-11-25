import Box from '@mui/material/Box';
import { Button } from '@mui/material';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useCountdownDate } from 'src/hooks/use-countdown';

import { _socials } from 'src/_mock';

import { SocialIcon } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function ComingSoonView() {
  const countdown = useCountdownDate(new Date('08/08/2025 21:30'));

  return (
    // <Container style={{ textAlign: 'center' }}>
    //   <Typography variant="h3" sx={{ mb: 2 }}>
    //     Ai  Shorts!
    //   </Typography>

    //   <Typography sx={{ color: 'text.secondary' }} >
    //    Stay informed effortlessly ! Our AI news shorther delivers concise updates. summarizing headlines in just 60 words.
    //   </Typography>

    //   {/* <ComingSoonIllustration sx={{ my: { xs: 5, sm: 10 } }} /> */}
    //   <img width='90%' height={390} style={{objectFit:"inherit", marginBottom:'2rem', marginTop:'2rem', width:'100%', height:'390px'}} src="https://i.pinimg.com/736x/b4/17/db/b417db405339afa64154b829e49824cb.jpg" alt="illustration" />

    //   {/* <Stack
    //     direction="row"
    //     justifyContent="center"
    //     divider={<Box sx={{ mx: { xs: 1, sm: 2.5 } }}>:</Box>}
    //     sx={{ typography: 'h2' }}
    //   >
    //     <TimeBlock label="days" value={countdown.days} />
    //     <TimeBlock label="hours" value={countdown.hours} />
    //     <TimeBlock label="minutes" value={countdown.minutes} />
    //     <TimeBlock label="seconds" value={countdown.seconds} />
    //   </Stack> */}
      
    //   {/* <TextField
    //     fullWidth
    //     placeholder="Enter your email"
    //     InputProps={{
    //       endAdornment: (
    //         <InputAdornment position="end">
    //           <Button variant="contained" size="large">
    //             Notify me
    //           </Button>
    //         </InputAdornment>
    //       ),
    //       sx: {
    //         pr: 0.5,
    //         [`&.${outlinedInputClasses.focused}`]: {
    //           boxShadow: (theme) => theme.customShadows.z20,
    //           transition: (theme) =>
    //             theme.transitions.create(['box-shadow'], {
    //               duration: theme.transitions.duration.shorter,
    //             }),
    //           [`& .${outlinedInputClasses.notchedOutline}`]: {
    //             border: (theme) =>
    //               `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.32)}`,
    //           },
    //         },
    //       },
    //     }}
    //     // sx={{ my: 5 }}
    //   /> */}
    //   <Button variant="contained" color="primary"
      
    //   >
    //       Intersted
    //     </Button>
    //     <Button variant="contained" color="primary"
    //     style={{marginLeft:'10px'}}
    //   >
    //     Not  Intersted
    //     </Button>
    //   <Stack spacing={1} alignItems="center" justifyContent="center" direction="row" mt={1}>
    //     {_socials.map((social) => (
    //       <IconButton key={social.name}>
    //         <SocialIcon icon={social.name} />
    //       </IconButton>
    //     ))}
    //   </Stack>
    // </Container>
    <></>
  );
}

function TimeBlock({ label, value }) {
  return (
    <div>
      <div> {value} </div>
      <Box sx={{ color: 'text.secondary', typography: 'body1' }}>{label}</Box>
    </div>
  );
}
