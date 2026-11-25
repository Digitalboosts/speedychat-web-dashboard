import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';
import { AmplifyChangePasswordView } from 'src/sections/auth/amplify/amplify-change-password-view';


// ----------------------------------------------------------------------

const metadata = { title: `Reset password | Amplify - ${CONFIG.site.name}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <AmplifyChangePasswordView />
    </>
  );
}
