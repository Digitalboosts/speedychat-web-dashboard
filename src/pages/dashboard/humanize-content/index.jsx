import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { HumanizeContent } from 'src/sections/humanize-content/humanize-content';


// ----------------------------------------------------------------------

const metadata = { title: `Humanize Content | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <HumanizeContent />
    </>
  );
}
