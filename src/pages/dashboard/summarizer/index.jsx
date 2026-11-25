import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { Summarizer } from 'src/sections/summarizer/summarizer';
import { UpdatedSummarizer } from 'src/sections/summarizer/updated-summarizer';

// ----------------------------------------------------------------------

const metadata = { title: `Summarizer | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      {/* <Summarizer /> */}
      <UpdatedSummarizer />
    </>
  );
}
