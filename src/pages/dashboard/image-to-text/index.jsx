import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ImageToText } from 'src/sections/image-to-text/image-to-text';

// ----------------------------------------------------------------------

const metadata = { title: `Image To Text | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ImageToText />
    </>
  );
}
