import { paths } from 'src/routes/paths';

import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export const navData = [
  { title: 'Pricing', path: '/pricing', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  { title: 'About', path: 'https://speedychat.io/about', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  { title: 'Privacy Policy', path: '/privacy-policy', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  { title: 'T & C', path: '/terms-and-conditions', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
  { title: 'Contact', path: 'https://speedychat.io/contact', icon: <Iconify width={22} icon="solar:home-2-bold-duotone" /> },
];
