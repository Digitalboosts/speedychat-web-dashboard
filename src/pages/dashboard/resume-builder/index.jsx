import { Helmet } from 'react-helmet-async';
import { CONFIG } from 'src/config-global';
import { ResumeBuilder } from 'src/sections/resume-builder/resume-builder';


// ----------------------------------------------------------------------

const metadata = { title: `Resume Builder | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ResumeBuilder />
    </>
  );
}
