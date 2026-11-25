import * as types from './actionType';

const initialState = {
  discoverData: [],
  discoverBookmarkData: [],
};

const reducer = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    // AI SHORTS
    case types.ALL_DISCOVER_DATA_REQUEST:
      return { ...state, isLoading: true };
    case types.ALL_DISCOVER_DATA_SUCCESS:
      return { ...state, isLoading: false, discoverData: [...state.discoverData, ...payload] };
    case types.ALL_DISCOVER_DATA_FAILURE:
      return { ...state, isLoading: false };

    // ALL SHORTS LIKED DATW
    case types.ALL_DATA_DISCOVER_BOOKMARK_REQUEST:
      return { ...state, isLoading: true };
    case types.ALL_DATA_DISCOVER_BOOKMARK_SUCCESS:
      return { ...state, isLoading: false, discoverBookmarkData: payload };
    case types.ALL_DATA_DISCOVER_BOOKMARK_FAILURE:
      return { ...state, isLoading: false };

    // case types.ADD_DISCOVER_BOOKMARK: {
    //   return {
    //     ...state,
    //     discoverBookmarkData: [...state.discoverBookmarkData, payload], // Add new object
    //   };
    // }

    case types.ADD_DISCOVER_BOOKMARK: {
      const exists = state.discoverBookmarkData.some((item) => item._id === payload._id);

      return {
        ...state,
        discoverBookmarkData: exists
          ? state.discoverBookmarkData.filter((item) => item._id !== payload._id) // Remove if exists
          : [...state.discoverBookmarkData, payload], // Add if not exists
      };
    }

    case types.RESET_DISCOVER_DATA:
      return { ...state, isLoading: false, discoverData: [] };

    default:
      return state;
  }
};

export { reducer };
