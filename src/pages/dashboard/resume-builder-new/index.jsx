import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { ResumeBuilderNew } from 'src/sections/resume-builder/resume-builder-new';


// ----------------------------------------------------------------------

const metadata = { title: `Resume Builder New | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ResumeBuilderNew />
    </>
  );
}
