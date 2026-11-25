import { useSelector } from 'react-redux';
import { useState, useCallback } from 'react';

import Card from '@mui/material/Card';

import { paths } from 'src/routes/paths';

import { useTabs } from 'src/hooks/use-tabs';

import { DashboardContent } from 'src/layouts/dashboard';
import { _userAbout, _userFeeds, _userFriends, _userGallery, _userFollowers } from 'src/_mock';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ProfileHome } from '../profile-home';
import { ProfileCover } from '../profile-cover';
import { ProfileFriends } from '../profile-friends';
import { ProfileGallery } from '../profile-gallery';
import { ProfileFollowers } from '../profile-followers';

// ----------------------------------------------------------------------

export function UserProfileView() {
  const { token } = useSelector((store) => store.AuthReducer);
  const { user,transactionHistory,account } = useSelector((store) => store.AuthReducer);
  console.log('UserProfileView user', user);
  const [searchFriends, setSearchFriends] = useState('');
  const [isProfile, setIsProfile]= useState(false)

  const tabs = useTabs('profile');

  const handleSearchFriends = useCallback((event) => {
    setSearchFriends(event.target.value);
  }, []);

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Profile"
        links={[
          { name: 'Chat', href: '/' },
          { name: 'User', href: '/user-profile' },
          { name: user?.name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <Card sx={{ mb: 3, height: 290 }}>
        <ProfileCover
          email={user?.email}
          name={user?.name}
          avatarUrl={user?.profile_image}
          coverUrl={_userAbout.coverUrl}
          setIsProfile={setIsProfile}
        />
      </Card>

      {tabs.value === 'profile' && <ProfileHome isProfile={isProfile} info={_userAbout} posts={_userFeeds} />}

      {tabs.value === 'followers' && <ProfileFollowers followers={_userFollowers} />}

      {tabs.value === 'friends' && (
        <ProfileFriends
          friends={_userFriends}
          searchFriends={searchFriends}
          onSearchFriends={handleSearchFriends}
        />
      )}

      {tabs.value === 'gallery' && <ProfileGallery gallery={_userGallery} />}
    </DashboardContent>
  );
}
