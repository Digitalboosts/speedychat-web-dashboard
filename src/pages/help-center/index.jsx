import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { HelpCenter } from 'src/sections/faqs/view';

import { ReferAndEarn } from 'src/sections/refer-and-earn/refer-and-earn';

// ----------------------------------------------------------------------

const metadata = { title: `Refer and Earn | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <HelpCenter />
    </>
  );
}
