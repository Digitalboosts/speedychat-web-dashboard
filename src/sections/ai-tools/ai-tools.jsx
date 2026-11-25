
import React from 'react';

import { Box, Grid, Typography } from '@mui/material';

import { aiToolsData, freeToolsData } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';

import { JobItem } from '../job/job-item';
/* eslint-disable arrow-body-style */

export const AiTools = () => {
  return (
    <DashboardContent>
      <Typography ml={1} variant='h4' >Premium Tools</Typography>
      <Box mt={2}>
        <Grid container spacing={3}>
          {aiToolsData.map((tool) => (
            <Grid item xs={12} sm={6} md={4} key={tool.id}>
              <JobItem job={tool} des={tool.des} />
            </Grid>
          ))}
        </Grid>
      </Box>
      <Box mt={7} sx={{background:"#42ccb4", padding:'25px', borderRadius:'10px'}}>
      <Typography mb={2} ml={1} variant='h2' color={"white"} textAlign={'center'}>Utility Tools</Typography>
        <Grid container spacing={3}>
          {freeToolsData.map((tool) => (
            <Grid item xs={12} sm={6} md={4} key={tool.id}>
              <JobItem job={tool} des={tool.des} freeTools={true}/>
            </Grid>
          ))}
        </Grid>
      </Box>
    </DashboardContent>
  );
};
