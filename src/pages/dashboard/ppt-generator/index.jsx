import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { PPTGenerator } from 'src/sections/ppt-generator/ppt-generator';

// ----------------------------------------------------------------------

const metadata = { title: `PPT Generator | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>
      <PPTGenerator />
    </>
  );
}
