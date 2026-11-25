import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { MagicWriteNew } from 'src/sections/magic-write/magic-write-new';

// ----------------------------------------------------------------------

const metadata = { title: `Magic Write Editor | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>
      <MagicWriteNew />
    </>
  );
}
