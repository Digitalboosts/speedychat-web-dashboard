import * as types from './actionType';

const initialState = {
  isLoading: false,
  isError: false,
  allAIAssistantList: [],
  allAiModels: [],
};

const reducer = (
  // eslint-disable-next-line default-param-last
  state = initialState,
  action
) => {
  const { type, payload } = action;
  switch (type) {
    // CREATE AI CONTENT
    case types.CREATE_AI_CONTENT_REQUEST:
      // Handle CREATE_AI_CONTENT_REQUEST action
      return { ...state, isLoading: true };
    case types.CREATE_AI_CONTENT_SUCCESS:
      // Handle CREATE_AI_CONTENT_SUCCESS action
      return { ...state, isLoading: false };
    case types.CREATE_AI_CONTENT_FAILURE:
      // Handle CREATE_AI_CONTENT_FAILURE action
      return { ...state, isLoading: false, isError: true };

    // SAVE AI CONTENT
    case types.SAVE_AI_CONTENT_REQUEST:
      // Handle SAVE_AI_CONTENT_REQUEST action
      return { ...state, isLoading: true };
    case types.SAVE_AI_CONTENT_SUCCESS:
      // Handle SAVE_AI_CONTENT_SUCCESS action
      return { ...state, isLoading: false };
    case types.SAVE_AI_CONTENT_FAILURE:
      // Handle SAVE_AI_CONTENT_FAILURE action
      return { ...state, isLoading: false, isError: true };

    // ALL AI ASSISTANT LIST
    case types.GET_ALL_AI_ASSISTANT_REQUEST:
      // Handle GET_ALL_AI_ASSISTANT_REQUEST action
      return { ...state, isLoading: true };
    case types.GET_ALL_AI_ASSISTANT_SUCCESS:
      // Handle GET_ALL_AI_ASSISTANT_SUCCESS action
      return { ...state, isLoading: false, allAIAssistantList: payload };
    case types.GET_ALL_AI_ASSISTANT_FAILURE:
      // Handle GET_ALL_AI_ASSISTANT_FAILURE action
      return { ...state, isLoading: false, isError: true };

    // DELETE TOOLS LIST
    case types.DELETE_AI_TOOLS_REQUEST:
      // Handle DELETE_AI_TOOLS_REQUEST action
      return { ...state, isLoading: true };
    case types.DELETE_AI_TOOLS_SUCCESS:
      // Handle DELETE_AI_TOOLS_SUCCESS action
      return { ...state, isLoading: false };
    case types.DELETE_AI_TOOLS_FAILURE:
      // Handle DELETE_AI_TOOLS_FAILURE action
      return { ...state, isLoading: false, isError: true };

    // GET ALL AI MODELS
    case types.GET_ALL_AI_MODELS_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_ALL_AI_MODELS_SUCCESS:
      return { ...state, isLoading: false, allAiModels: payload };
    case types.GET_ALL_AI_MODELS_FAILURE:
      return { ...state, isLoading: false, isError: true };

    default:
      return state;
  }
};

export { reducer };
