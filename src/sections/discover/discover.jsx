import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Grid,
  IconButton,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Iconify } from 'src/components/iconify';
import useFormatDate from 'src/hooks/useFormatDate';
import { DashboardContent } from 'src/layouts/dashboard';
import {
  addDiscoverBookmark,
  getDiscoverBookmarkData,
  getDiscoverData,
  resetDiscoverData,
} from 'src/redux/discoverReducer/action';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import DiscoverIcon from '@mui/icons-material/Explore';
import { toast } from 'sonner';
import axios from 'axios';
const API_KEY = import.meta.env.VITE_API_BASE_URL;
import appStore from '../../assets/image/appStoreicon.png';
import gPlayStore from '../../assets/image/playstoreIcon.png';
import { useNavigate, useParams } from 'react-router';
import AuthModal from 'src/components/authModal/authModal';
import { getFreeToken } from 'src/redux/authReducer/action';
import { FileManagerShareDialog } from '../file-manager/file-manager-share-dialog';
import { logger } from 'src/utils/logger';

export function Discover() {
  const { discoverData, discoverBookmarkData } = useSelector((store) => store.DiscoverReducer);
  const [articles, setArticles] = useState([]);
  const [limit, setLimit] = useState(0); // State to manage current data limit
  const [newLimit, setNewLimit] = useState(10); // State to manage current data limit
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMoreData, setHasMoreData] = useState(true); // Add hasMoreData state
  const [showBookmark, setShowBookmark] = useState(false);
  const [authModalVisible, setAuthModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [shareModal, setShareModal] = useState(false);
  const [shareArticle, setShareArticle] = useState(null);
  const scrollContainerRef = useRef(null);
  const ENV_TYPE = import.meta.env.VITE_ENV_TYPE;
  logger.log("articles:", articles);

  const navigate = useNavigate();
  const { slug } = useParams();
  const id = slug?.split('-').pop();
  const { allMessage, token, isAuth, freeToken } = useSelector((store) => store.AuthReducer);
  const category1 = allMessage
    ?.filter((tool) => tool.tool_name === 'NewsApp')
    ?.map((tool) => tool.msg)[0];

  let jsonStr = category1?.replace(/'/g, '"');
  let categories = [];

  try {
    if (jsonStr) {
      categories = JSON.parse(jsonStr);
    }
  } catch (error) {
    // logger.error('Error parsing JSON:', error);
  }

  // logger.log('Disc:', discoverData);
  // logger.log('articles:', articles);
  // logger.log('discoverBookmarkData:', discoverBookmarkData);

  useEffect(() => {
    const handleFetchArticle = async () => {
      if (id) {
        try {
          const fetchedArticle = await fetchSingleArticle(id);
          // logger.log('fetchedArticle:', fetchedArticle);
          if (fetchedArticle) {
            const updatedArticles = articles.filter(
              (article) => article._id !== fetchedArticle._id
            );
            setArticles([fetchedArticle, ...updatedArticles]);
            navigate(`/discover/${fetchedArticle?.summary_dict?.slug}`);
          }
        } catch (error) {
          // logger.error('Error handling article fetch:', error);
        }
      }
    };

    handleFetchArticle();
  }, []);

  // logger.log('id:', id);
  // logger.log('page1');

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchDiscoverData = () => {
      dispatch(resetDiscoverData());
      const disdata = dispatch(getDiscoverData(limit, newLimit, isAuth ? token?.access : freeToken));
      // logger.log('disdata:', disdata);
      setIsLoadingMore(false);
    };
    fetchDiscoverData();
  }, []);

  useEffect(() => {
    dispatch(getDiscoverBookmarkData(isAuth ? token?.access : freeToken));
  }, []);

  useEffect(() => {
    // logger.log('discoverDataRba:', discoverData);
    // logger.log('selectedCategory:', selectedCategory);
    // Filter discoverData based on selectedCategory with case-insensitive comparison
    if (selectedCategory === 'All') {
      setArticles(discoverData);
    } else {
      setArticles(
        discoverData.filter(
          (item) => item.categories.toLowerCase() === selectedCategory.toLowerCase()
        )
      );
    }
  }, [selectedCategory, discoverData]);

  // logger.log(scrollContainerRef);

  const scroll = (scrollOffset) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += scrollOffset;
    }
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category === 'All' ? 'All' : category);
  };
  // 66f2489830a66eb846df3ff2
  const filteredArticles = selectedCategory
    ? discoverData.filter((article) => article.categories === selectedCategory.toLowerCase())
    : discoverData;

  // logger.log('filteredArticles:', filteredArticles);

  const loadMoreData = () => {
    if (!isLoadingMore && hasMoreData) {
      setIsLoadingMore(true);
      setLimit(prevLimit => {
        const updatedLimit = prevLimit + 10;
        // logger.log("Updated limit:", updatedLimit);
        return updatedLimit;
      });

      setNewLimit(prevNewLimit => {
        const updatedNewLimit = prevNewLimit + 10;
        // logger.log("Updated newLimit:", updatedNewLimit);
        return updatedNewLimit;
      });
      // Use updated values directly for the API call
      const updatedLimit = limit + 10;
      const updatedNewLimit = newLimit + 10;
      // const newLimit = limit + 10;
      dispatch(getDiscoverData(updatedLimit, updatedNewLimit, isAuth ? token?.access : freeToken))
        .then((data) => {
          setIsLoadingMore(false);
        })
        .finally(() => {
          setIsLoadingMore(false);
        });
    }
  };


  const handleBookmarkRequest = async (id, isBookmarked) => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }
    // logger.log('clickeddd');
    const url = `${API_KEY}news/favourite/?favourite=${isItemBookmarked(id) ? false : true}&news_id=${id}`;
    const options = {
      method: 'PUT',
      url: url,
      headers: {
        Authorization: `Bearer ${token.access}`,
        'Content-Type': 'application/json',
      },
    };

    const article = articles.find((item) => item._id === id);
    if (article) {
      dispatch(addDiscoverBookmark(article));
    }

    try {
      const response = await axios(options);
      // logger.log('response:', response);
      if (response.status === 202) {
        toast.success(
          isItemBookmarked(id) ? 'Removed from bookmarks successfully' : 'Bookmarked successfully'
        );
        // dispatch(discoverData(limit));
        dispatch(getDiscoverBookmarkData(isAuth ? token?.access : freeToken));
      }
    } catch (error) {
      // logger.error('Error bookmarking the news item:', error);
    }
  };

  // Bookmark section code ---------------------------------------------------------

  const handleBookmark = () => {
    if (!isAuth) {
      setAuthModalVisible(true);
      return;
    }
    // logger.log('bookmark');
    navigate(`/discover`);
    setShowBookmark(!showBookmark);
  };

  const isItemBookmarked = (itemId) => {
    // logger.log('hello:', discoverBookmarkData);
    // Filter items where 'favourite' is true
    const bookmarkedItems = discoverBookmarkData.filter((item) => item.favourite);

    // Check if any of the bookmarked items has the same ID as the passed itemId
    return bookmarkedItems.some((item) => item._id === itemId);
  };

  const fetchSingleArticle = async (articleId) => {
    const tokenResponse = await dispatch(getFreeToken(ENV_TYPE));
    const tokenData = tokenResponse?.data?.data?.[0];

    // Construct the freeToken string from the response
    const newFreeToken = tokenData
      ? `${tokenData.tt}${tokenData.msg}${tokenData.tool_name}${tokenData.status}${tokenData.ct}${tokenData.wd}`
      : ''; // Fallback to empty string if data is not available

    // logger.log('getToken:', newFreeToken);
    try {
      const response = await axios.get(`${API_KEY}get/aishorts/news/by/id/?news_id=${articleId}`, {
        headers: {
          Authorization: `Bearer ${isAuth ? token?.access : newFreeToken}`,
        },
      });
      // logger.log('result: ' + response);
      return response?.data?.data; // Return the fetched article data
    } catch (error) {
      navigate('/discover');
      // logger.error('Error fetching article data:', error);
    }
  };

  const handleArticleClick = async (clickedArticle) => {
    // logger.log('hello');
    try {
      // logger.log("xxxx:",clickedArticle)
      // Fetch detailed article data
      const fetchedArticle = await fetchSingleArticle(clickedArticle?._id);
      // logger.log("zzzz:",fetchedArticle)

      // If the article is fetched successfully, update the articles list
      if (fetchedArticle) {
        const updatedArticles = articles.filter((article) => article._id !== fetchedArticle._id); // Remove the clicked article from the list
        setArticles([fetchedArticle, ...updatedArticles]); // Place the fetched article at the first position
      }

      // Navigate after the article data is updated
      navigate(`/discover/${clickedArticle?.summary_dict?.slug}-${clickedArticle?._id}`);
    } catch (error) {
      // logger.error('Error handling article click:', error);
    }
  };

  // logger.log('DddL:', discoverBookmarkData?.favourate);
  // logger.log('discoverData:', discoverData);

  // logger.log('articleszzzzzz:', articles);

  // Helper function to replace keyword text with hyperlinks
  const addLinksToSummary = (summary, keywords) => {
    let updatedSummary = summary;

    keywords?.forEach((keyword) => {
      const keywordText = keyword.Concept;
      const keywordUrl = keyword.Wikipedia_URL;

      // Create a regex to find the keyword text in the summary, case-insensitive
      const regex = new RegExp(`\\b(${keywordText})\\b`, 'gi');

      // Replace the keyword text with a link styled in green
      updatedSummary = updatedSummary.replace(
        regex,
        `<a href="${keywordUrl}" target="_blank" style="color: #00a76f; text-decoration: none; font-weight:700">$1</a>`
      );
    });

    return updatedSummary;
  };

  return (
    <DashboardContent>
      {/* Header section with title and new chat button */}
      <Stack direction="row" alignItems="center" justifyContent="space-between" mb={3}>
        <Typography variant="h4">{showBookmark ? 'Bookmark' : 'Discover'}</Typography>
        <Button
          variant="contained"
          color={showBookmark ? 'inherit' : 'primary'}
          onClick={handleBookmark}
          startIcon={showBookmark ? <DiscoverIcon /> : <BookmarkIcon />}
        >
          {showBookmark ? 'Discover' : 'Bookmark'}
        </Button>
      </Stack>
      <Box
        sx={{
          backgroundColor: '#1e1e1e',
          height: '50px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 20px',
          flexWrap: 'wrap',
        }}
      >
        <Typography
          sx={{
            flex: 1,
            color: '#fff',
            fontSize: { xs: '12px', sm: '14px' },
          }}
        >
          For the best experience, use SpeedyChat on your smartphones
        </Typography>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '10px',
            flexBasis: 'auto',
            flexShrink: 0,
            alignItems: 'center',
          }}
        >
          <a
            href="https://play.google.com/store/apps/details?id=com.writingassistantapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={gPlayStore} alt="Google Play" width={25} />
          </a>

          <a
            href="https://apps.apple.com/in/app/speedychat-pdf-chat-ai-tools/id6670736743"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={appStore} alt="App Store" width={25} />
          </a>
        </Box>
      </Box>

      {showBookmark ? (
        <Stack
          sx={{ pt: '15px' }} // Ensure the Stack is scrollable
        >
          <Box pt={2}>
            {discoverBookmarkData.map((article) => (
              <Card
                key={article._id}
                sx={{ marginBottom: 4 }} // Combined sx prop
              >
                <Grid container spacing={2}>
                  {/* Image on the left */}
                  <Grid item xs={12} md={4}>
                    <CardMedia
                      component="img"
                      image={article?.featured_image}
                      alt={article?.summary_dict?.title}
                      sx={{ width: '100%', height: '290px' }}
                    />

                    <IconButton
                      onClick={() => handleBookmarkRequest(article._id, article.favourite)}
                      style={{
                        height: '45px',
                        width: '45px',
                        position: 'absolute',
                        top: '5px',
                        left: '5px',
                        opacity: '100%',
                        backgroundColor: '#1e1e1e',
                      }}
                    >
                      {isItemBookmarked(article._id) ? (
                        <BookmarkIcon style={{ color: '#00a76f' }} />
                      ) : (
                        <BookmarkBorderIcon style={{ color: '#fff' }} />
                      )}
                    </IconButton>
                  </Grid>

                  {/* Content on the middle */}

                  <Grid item xs={12} md={8}>
                    <CardContent
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Stack>
                        <Typography
                          variant="h6"
                          gutterBottom
                          onClick={() => handleArticleClick(article)}
                          style={{ cursor: 'pointer' }}
                          onMouseEnter={(e) => (e.target.style.color = '#00a76f')}
                          onMouseLeave={(e) => (e.target.style.color = 'inherit')}
                        >
                          {article?.summary_dict?.title}
                        </Typography>

                        {/* Apply the helper function to add links */}
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          dangerouslySetInnerHTML={{
                            __html: addLinksToSummary(
                              article?.summary_dict?.summary,
                              article?.summary_dict?.keywords
                            ),
                          }}
                        />
                      </Stack>

                      <Stack
                        direction="row"
                        spacing={2}
                        alignItems="center"
                        justifyContent="space-between"
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'center',
                          }}
                        >
                          {article?.reference_url?.map((ref, index) => (
                            <Link key={index} href={ref.url} target="_blank" underline="none">
                              <CardMedia
                                component="img"
                                image={ref.logo}
                                alt={article.summary_dict?.title}
                                sx={{
                                  width: '20px',
                                  height: '20px',
                                  objectFit: 'cover',
                                  borderRadius: '100%',
                                }}
                                title={ref?.domain}
                              />
                            </Link>
                          ))}
                        </Box>
                        {/* Date positioned in the bottom right corner */}
                        <Box
                          sx={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            alignItems: 'flex-end',
                            mt: 2,
                            pr: 2,
                            pb: 2,
                          }}
                        >
                          <Typography variant="body2" color="textSecondary">
                            {useFormatDate(article.created_at)} {/* Call the function here */}
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Grid>

                  {/* Content on the right */}
                </Grid>
              </Card>
            ))}
          </Box>
        </Stack>
      ) : (
        <>
          <Box display="flex" alignItems="center" mt={3} pb={2}>
            <IconButton onClick={() => scroll(-100)}>
              <svg width="0.8em" height="0.8em" viewBox="0 0 14 14" fill="none">
                <path
                  d="M9.90828 1.473C9.67463 1.23936 9.30698 1.22138 9.05272 1.41909L8.99166 1.473L3.80647 6.65819C3.57282 6.89184 3.55485 7.25949 3.75255 7.51375L3.80647 7.57481L8.99166 12.76C9.24478 13.0131 9.65516 13.0131 9.90828 12.76C10.1419 12.5263 10.1599 12.1587 9.9622 11.9044L9.90828 11.8434L5.1814 7.1165L9.90828 2.38962C10.1614 2.13651 10.1614 1.72612 9.90828 1.473Z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M8.9755 1.33163L8.909 1.39035L3.72398 6.57569C3.44821 6.85146 3.42709 7.28524 3.66045 7.58536L3.66493 7.59112L3.72382 7.65746L8.90916 12.8425C9.20784 13.1412 9.69209 13.1412 9.99077 12.8425C10.2665 12.5667 10.2877 12.1329 10.0543 11.8328L10.0498 11.8271L9.99093 11.7607L5.34639 7.1165L9.99077 2.47212C10.2895 2.17344 10.2895 1.68919 9.99077 1.39051C9.71501 1.11474 9.28123 1.09362 8.98111 1.32698L8.9755 1.33163ZM9.90828 2.38962C10.1614 2.13651 10.1614 1.72612 9.90828 1.473C9.67463 1.23936 9.30698 1.22138 9.05272 1.41909L8.99166 1.473L3.80647 6.65819C3.57282 6.89184 3.55485 7.25949 3.75255 7.51375L3.80647 7.57481L8.99166 12.76C9.24478 13.0131 9.65516 13.0131 9.90828 12.76C10.1419 12.5263 10.1599 12.1587 9.9622 11.9044L9.90828 11.8434L5.1814 7.1165L9.90828 2.38962Z"
                  fill="currentColor"
                />
              </svg>
            </IconButton>
            <Box
              ref={scrollContainerRef}
              // onScroll={handleScroll}
              sx={{
                display: 'flex',
                overflow: 'auto',
                whiteSpace: 'nowrap',
                width: '100%',
                '&::-webkit-scrollbar': {
                  display: 'none',
                } /* Hide scrollbar for Chrome, Safari, and Opera */,
                '-ms-overflow-style': 'none' /* Hide scrollbar for Internet Explorer and Edge */,
                scrollbarWidth: 'none' /* Hide scrollbar for Firefox */,
              }}
            >
              {/* Chip for All */}
              <Chip
                label="All"
                size="large"
                variant={selectedCategory === 'All' ? 'filled' : 'outlined'}
                clickable
                onClick={() => handleSelectCategory('All')}
                sx={{ margin: '0 8px', border: '1.5px solid #42ccb4' }}
              />

              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  variant={selectedCategory === category ? 'filled' : 'outlined'}
                  clickable
                  size="large"
                  onClick={() => handleSelectCategory(category)}
                  sx={{ margin: '0 8px', border: '1.5px solid #42ccb4' }}
                />
              ))}
            </Box>
            <IconButton onClick={() => scroll(100)}>
              <svg width="0.8em" height="0.8em" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3.8065 1.473C4.04015 1.23936 4.4078 1.22138 4.66206 1.41909L4.72312 1.473L9.90831 6.65819C10.142 6.89184 10.1599 7.25949 9.96223 7.51375L9.90831 7.57481L4.72312 12.76C4.47001 13.0131 4.05962 13.0131 3.8065 12.76C3.57286 12.5263 3.55488 12.1587 3.75259 11.9044L3.8065 11.8434L8.53338 7.1165L3.8065 2.38962C3.55339 2.13651 3.55339 1.72612 3.8065 1.473Z"
                  fill="currentColor"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M4.73929 1.33163L4.80578 1.39035L9.99081 6.57569C10.2666 6.85146 10.2877 7.28524 10.0543 7.58536L10.0499 7.59112L9.99096 7.65746L4.80562 12.8425C4.50694 13.1412 4.02269 13.1412 3.72401 12.8425C3.44824 12.5667 3.42712 12.1329 3.66048 11.8328L3.66496 11.8271L3.72385 11.7607L8.36829 7.1165L3.72401 2.47212C3.42531 2.17344 3.42531 1.68919 3.72401 1.39051C4.00079 1.11474 4.43456 1.09362 4.73468 1.32698L4.73929 1.33163ZM3.8065 2.38962C3.55339 2.13651 3.55339 1.72612 3.8065 1.473C4.04015 1.23936 4.4078 1.22138 4.66206 1.41909L4.72312 1.473L9.90831 6.65819C10.142 6.89184 10.1599 7.25949 9.96223 7.51375L9.90831 7.57481L4.72312 12.76C4.47001 13.0131 4.05962 13.0131 3.8065 12.76C3.57286 12.5263 3.55488 12.1587 3.75259 11.9044L3.8065 11.8434L8.53338 7.1165L3.8065 2.38962Z"
                  fill="currentColor"
                />
              </svg>
            </IconButton>
          </Box>

          <Stack
            // ref={scrollContainerRef}
            // onScroll={handleScroll}
            sx={{ pt: '15px' }} // Ensure the Stack is scrollable
          >
            <Box p={2}>
              {articles.map((article) => (
                <Card
                  key={article._id}
                  sx={{ marginBottom: 4 }} // Combined sx prop
                >
                  <Grid container spacing={2}>
                    {/* Image on the left */}
                    <Grid item xs={12} md={4}>
                      <CardMedia
                        component="img"
                        image={article?.featured_image}
                        alt={article?.summary_dict?.title}
                        sx={{ width: '100%', height: '290px' }}
                      />

                      <IconButton
                        onClick={() => handleBookmarkRequest(article._id, article.favourite)}
                        style={{
                          height: '45px',
                          width: '45px',
                          position: 'absolute',
                          top: '5px',
                          left: '5px',
                          opacity: '100%',
                          backgroundColor: '#1e1e1e',
                        }}
                      >
                        {isItemBookmarked(article._id) ? (
                          <BookmarkIcon style={{ color: '#00a76f' }} />
                        ) : (
                          <BookmarkBorderIcon style={{ color: '#fff' }} />
                        )}
                      </IconButton>

                      <IconButton
                        onClick={() => {
                          setShareArticle(article);
                          logger.log("blobUrl:", `https://app.speedychat.io/discover/${article?.summary_dict?.slug}-${article?._id}`);
                          setShareModal(true)
                        }} // Pass your blob URL
                        style={{
                          height: '45px',
                          width: '45px',
                          position: 'absolute',
                          top: '5px',
                          left: '55px',
                          opacity: '100%',
                          backgroundColor: '#1e1e1e',
                        }}
                      >
                        <ShareIcon style={{ color: '#fff' }} />
                      </IconButton>

                    </Grid>

                    {/* Content on the middle */}

                    <Grid item xs={12} md={8}>
                      <CardContent
                        sx={{
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <Stack>
                          <Typography
                            variant="h6"
                            gutterBottom
                            onClick={() => handleArticleClick(article)}
                            style={{ cursor: 'pointer' }}
                            onMouseEnter={(e) => (e.target.style.color = '#00a76f')}
                            onMouseLeave={(e) => (e.target.style.color = 'inherit')}
                          >
                            {article?.summary_dict?.title}
                          </Typography>

                          {/* Apply the helper function to add links */}
                          <Typography
                            variant="body1"
                            color="text.secondary"
                            dangerouslySetInnerHTML={{
                              __html: addLinksToSummary(
                                article?.summary_dict?.summary,
                                article?.summary_dict?.keywords
                              ),
                            }}
                          />

                          {/* <Box
                            sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', marginTop: '10px' }}
                          >
                            {article?.summary_dict?.keywords?.map((ele, index) => (
                              <a
                                href={ele.Wikipedia_URL}
                                key={index}
                                style={{
                                  backgroundColor: '#fafafa',
                                  textAlign: 'center',
                                  textDecoration: 'none',
                                  color: '#1e1e1e',
                                  fontSize: '10px',
                                  padding: '2px 6px',
                                  borderRadius: '4px',
                                }}
                                target="_blank"
                              >
                                {ele.Concept}
                              </a>
                            ))}
                          </Box> */}
                        </Stack>

                        <Stack
                          direction="row"
                          spacing={2}
                          mt={1}
                          alignItems="center"
                          justifyContent="space-between"
                        >
                          <Box
                            sx={{
                              display: 'flex',
                              gap: '10px',
                              alignItems: 'center',
                            }}
                          >
                            {article?.reference_url?.map((ref, index) => (
                              <Link key={index} href={ref.url} target="_blank" underline="none">
                                <CardMedia
                                  component="img"
                                  image={ref.logo}
                                  alt={article.summary_dict?.title}
                                  sx={{
                                    width: '20px',
                                    height: '20px',
                                    objectFit: 'cover',
                                    borderRadius: '100%',
                                  }}
                                  title={ref?.domain}
                                />
                              </Link>
                            ))}
                          </Box>
                          {/* Date positioned in the bottom right corner */}
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'flex-end',
                              alignItems: 'flex-end',
                              pr: 2,
                            }}
                          >
                            <Typography variant="body2" color="textSecondary">
                              {useFormatDate(article.created_at)} {/* Call the function here */}
                            </Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Grid>

                    {/* Content on the right */}
                  </Grid>
                </Card>
              ))}
            </Box>
            <Button
              variant="contained"
              color="success"
              onClick={loadMoreData}
              style={{ width: '250px', margin: 'auto' }} // Adjust the width here
            >
              Load more
            </Button>
          </Stack>
        </>
      )}
      {isLoadingMore && (
        <Box display="flex" justifyContent="center" mt={3}>
          <CircularProgress />
        </Box>
      )}

      <AuthModal
        heading="Login to continue"
        description="Log in or sing up to access premium tools, file chat, AI Assistant, and more"
        isAuth={isAuth}
        visible={authModalVisible}
        onClose={() => setAuthModalVisible(false)}
        setAuthModalVisible={setAuthModalVisible}
      />
      <FileManagerShareDialog
        message={`*${shareArticle?.summary_dict?.title}*
${shareArticle?.summary_dict?.summary?.split(' ').slice(0, 15).join(' ')}...

📝 Check out this awesome article on SpeedyChat!

Read now: https://app.speedychat.io/discover/${shareArticle?.summary_dict?.slug}-${shareArticle?._id}
`}
        link={`https://app.speedychat.io/discover/${shareArticle?.summary_dict?.slug}-${shareArticle?._id}`}
        open={shareModal}
        shared={false}
        onCopyLink={() => {
          navigator.clipboard.writeText(`https://app.speedychat.io/discover/${shareArticle?.summary_dict?.slug}-${shareArticle?._id}`);
          toast.success('Link copied!');
        }}
        onClose={() => setShareModal(false)}
      />

    </DashboardContent>
  );
}
