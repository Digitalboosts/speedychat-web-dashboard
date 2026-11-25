import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { ScanToNativePdf } from 'src/sections/scan-to-native-pdf/scan-to-native-pdf';

// ----------------------------------------------------------------------

const metadata = { title: `Scanned To Native Pdf | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <ScanToNativePdf />
    </>
  );
}
