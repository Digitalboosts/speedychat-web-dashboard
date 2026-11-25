import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { AssuredSeo } from 'src/sections/assured-seo/assured-seo';


// ----------------------------------------------------------------------

const metadata = { title: `Assured Seo | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <AssuredSeo />
    </>
  );
}
