import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { DraftManagerView } from 'src/sections/draft-manager/view';


// ----------------------------------------------------------------------

const metadata = { title: `Drafts | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DraftManagerView />
    </>
  );
}
