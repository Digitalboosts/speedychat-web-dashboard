import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { AiTools } from 'src/sections/ai-tools/ai-tools';

// ----------------------------------------------------------------------

const metadata = { title: `AI Tools | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <AiTools />
    </>
  );
}
