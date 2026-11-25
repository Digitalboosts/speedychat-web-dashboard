import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { MagicWrite } from 'src/sections/magic-write/magic-write';


// ----------------------------------------------------------------------

const metadata = { title: `Magic Write | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <MagicWrite />
    </>
  );
}
