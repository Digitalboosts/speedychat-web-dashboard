import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { AllAiAssistant } from 'src/sections/all-ai-assistant/all-ai-assistant';

// ----------------------------------------------------------------------

const metadata = { title: `AllAiAssistant | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <AllAiAssistant />
    </>
  );
}
