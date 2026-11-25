import axios from 'axios';

import * as types from './actionType';
import { logger } from 'src/utils/logger';

const API_KEY = import.meta.env.VITE_API_BASE_URL;

// -----------------------------------------------------------------------------
// PAID TOOLS
// -----------------------------------------------------------------------------

// ------------------------------------------------------------------------------------------------------------
// COMMON UPLOAD PREVIEW URL API
// ------------------------------------------------------------------------------------------------------------

// Logout
export const removeToolFromStore = () => (dispatch) => {
  dispatch({ type: types.LOGOUT });
  return 'Logout Successful';
};

// Get Upload Preview URL
export const getUploadPreviewUrl = (payload, token) => (dispatch) => {
  const { formData } = payload;
  // logger.log('Payload:', formData);
  dispatch({ type: types.GET_UPLOAD_PREVIEW_URL_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}generate/blob/url/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token.access}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('getUploadPreviewUrlResponse:', res.data);
      dispatch({ type: types.GET_UPLOAD_PREVIEW_URL_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('getUploadPreviewUrlError:', err);
      dispatch({ type: types.GET_UPLOAD_PREVIEW_URL_FAILURE, payload: err });
      throw err;
    });
};

// ------------------------------------------------------------------------------------------------------------
// 1. SUMMARIZER:
// ------------------------------------------------------------------------------------------------------------

// Upload File
export const uploadSummarizerFile = (payload, token) => (dispatch) => {
  const { formData } = payload;
  // const payloadData = {formData, filetype: "summarizer",
  //   language: ["en"]};

  // logger.log("payloadData",payloadData)
  dispatch({ type: types.UPLOAD_SUMMARIZER_FILE_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}process/summarizer/with_file/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token.access}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('uploadSummarizerFileResponse:', res.data);
      dispatch({ type: types.UPLOAD_SUMMARIZER_FILE_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('uploadSummarizerFileError:', err);
      dispatch({ type: types.UPLOAD_SUMMARIZER_FILE_FAILURE, payload: err });
      throw err;
    });
};

// Upload Text
export const uploadSummarizerText = (payload, token) => (dispatch) => {
  const formData = payload;
  dispatch({ type: types.UPLOAD_SUMMARIZER_TEXT_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}process/summarizer/with_text/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token.access}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('uploadSummarizerTextResponse:', res.data);
      dispatch({ type: types.UPLOAD_SUMMARIZER_TEXT_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('uploadSummarizerTextError:', err);
      dispatch({ type: types.UPLOAD_SUMMARIZER_TEXT_FAILURE, payload: err });
      throw err;
    });
};
// Fetch Summarizer Prompt Names
export const getSummarizerPromptNames = (token) => async (dispatch) => {
  dispatch({ type: types.GET_SUMMARIZER_PROMPT_NAMES_REQUEST });
  try {
    const response = await fetch(`${API_KEY}get/summarizer/prompt/name/`, {
      headers: {
        'Authorization': `Bearer ${token.access}`,
      },
    });
    const data = await response.json();
    dispatch({ type: types.GET_SUMMARIZER_PROMPT_NAMES_SUCCESS, payload: data.prompt_names || [] });
  } catch (error) {
    dispatch({ type: types.GET_SUMMARIZER_PROMPT_NAMES_FAILURE, payload: error });
  }
};
// ------------------------------------------------------------------------------------------------------------
// 2. PPT Generator:
// ------------------------------------------------------------------------------------------------------------

// 2(a). Post PPT Details
export const postPPTDetails = (payload, token) => (dispatch) => {
  dispatch({ type: types.POST_PPT_DETAILS_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}ppt/text/layouts/`,
    data: payload, // Use payload directly
    headers: {
      Authorization: `Bearer ${token.access}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      logger.log('postPPTDetailsResponse:', res);
      dispatch({ type: types.POST_PPT_DETAILS_SUCCESS });
      return res;
    })
    .catch((err) => {4
      logger.log('postPPTDetailsError:', err);
      dispatch({ type: types.POST_PPT_DETAILS_FAILURE });
      throw err;
    });
};

// 2(b). Post PPT Image Details
export const postPPTImageDetails = (payload, token) => (dispatch) => {
  // logger.log('payload:', payload);
  dispatch({ type: types.POST_PPT_IMAGE_DETAILS_REQUEST });
  return axios
    .post(`${API_KEY}insert/ppt/image/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      logger.log('postPPTImageDetailsSuccess:', res);
      dispatch({ type: types.POST_PPT_IMAGE_DETAILS_SUCCESS, payload: res });
      return res;
    })
    .catch((err) => {
      logger.log('postPPTImageDetailsError:', err);
      dispatch({ type: types.POST_PPT_IMAGE_DETAILS_FAILURE });
      throw err;
    });
};

// 2(c). Post Generated PPT Details (Not used. Delete it later)
// export const postGeneratedPPTDetails = (payload, token) => (dispatch) => {
//   const { formData } = payload;
//   // logger.log("formData:", formData)
//   dispatch({ type: types.POST_GENERATED_PPT_DETAILS_REQUEST });
//   const options = {
//     method: 'POST',
//     url: `${API_KEY}save/ppt/`,
//     data: formData,
//     headers: {
//       Authorization: `Bearer ${token.access}`,
//       'Content-Type': 'multipart/form-data',
//     },
//   };
//   return axios(options)
//     .then((res) => {
//       // logger.log('postGeneratedPPTDetailsResponse:', res);
//       dispatch({ type: types.POST_GENERATED_PPT_DETAILS_SUCCESS });
//       return res;
//     })
//     .catch((err) => {
//       // logger.log('postGeneratedPPTDetailsError:', err);
//       dispatch({ type: types.POST_GENERATED_PPT_DETAILS_FAILURE });
//       throw err;
//     });
// };

// 2(d). Post Generated PPT File
export const postGeneratedPPTFile = (payload, token) => (dispatch) => {
  // logger.log("formData:", payload)
  dispatch({ type: types.POST_GENERATED_PPT_FILE_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}save/ppt/`,
    data: payload,
    headers: {
      Authorization: `Bearer ${token.access}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('postGeneratedPPTFileResponse:', res);
      dispatch({ type: types.POST_GENERATED_PPT_FILE_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('postGeneratedPPTFileError:', err);
      dispatch({ type: types.POST_GENERATED_PPT_FILE_FAILURE });
      throw err;
    });
};

// ------------------------------------------------------------------------------------------------------------
// 3. Image To Text:
// ------------------------------------------------------------------------------------------------------------

// Upload File :DONE>>>>>>>>>>>>>>

export const uploadImageToTextFile = (payload, token) => (dispatch) => {
  const { formData } = payload;
  // logger.log("payload",payload)
  dispatch({ type: types.UPLOAD_SCANNED_TO_TEXT_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}scanned_pdf/text/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token.access}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('uploadScannedToTextFileResponse:', res);
      dispatch({ type: types.UPLOAD_SCANNED_TO_TEXT_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('uploadScannedToTextFileError:', err);
      dispatch({ type: types.UPLOAD_SCANNED_TO_TEXT_FAILURE });
      throw err;
    });
};

// ------------------------------------------------------------------------------------------------------------
// 4. MAKE HUMANIZED CONTENT:
// ------------------------------------------------------------------------------------------------------------
export const makeHumanizedContent = (payload, token) => (dispatch) => {
  // logger.log('Payload:', payload, token);
  dispatch({ type: types.MAKE_HUMANIZED_CONTENT_REQUEST });

  return axios
    .post(`${API_KEY}humanized/content/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('makeHumanizedContent:', res ,payload);
      dispatch({ type: types.MAKE_HUMANIZED_CONTENT_SUCCESS, payload: res });
      return res;
    })
    .catch((err) => {
      // logger.error('makeHumanizedContent', err);
      dispatch({ type: types.MAKE_HUMANIZED_CONTENT_FAILURE, payload: err });
      throw err;
    });
};

// ------------------------------------------------------------------------------------------------------------
// 5. PERFORM UNDETECTABLE SEO:
// ------------------------------------------------------------------------------------------------------------
export const performUndetectableSeoAction = (payload, token) => (dispatch) => {
  // logger.log('Payload:', payload, token);
  dispatch({ type: types.PERFORM_UNDETECTABLE_SEO_REQUEST });
  console.log('performUndetectableSeoActionPayload:', payload);
  return axios
    .post(`${API_KEY}undetectable/seo/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('Undetectable SEO Response:', res);
      dispatch({ type: types.PERFORM_UNDETECTABLE_SEO_SUCCESS, payload: res });
      return res;
    })
    .catch((err) => {
      // logger.error('Undetectable SEO Error:', err);
      dispatch({ type: types.PERFORM_UNDETECTABLE_SEO_FAILURE, payload: err });
      throw err;
    });
};

// ------------------------------------------------------------------------------------------------------------
// 6. Scanned To Native:
// ------------------------------------------------------------------------------------------------------------

// Upload File :DONE>>>>>>>>>>>>>>
export const uploadScannedToNativeFile = (payload, token) => (dispatch) => {
  const { formData } = payload;
  dispatch({ type: types.UPLOAD_SCANNED_TO_NATIVE_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}scan_pdf/native_pdf/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token.access}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('uploadScannedToNativeFileResponse:', res);
      dispatch({ type: types.UPLOAD_SCANNED_TO_NATIVE_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('uploadScannedToNativeFileError:', err);
      dispatch({ type: types.UPLOAD_SCANNED_TO_NATIVE_FAILURE });
      throw err;
    });
};

// ------------------------------------------------------------------------------------------------------------
// 7. Magic Write
// ------------------------------------------------------------------------------------------------------------

// 7(a). Post Difficulty Text:
export const postDifficultyText = (payload, token) => (dispatch) => {
  logger.log('postMagiDifficultyPayload:', payload, token);
  dispatch({ type: types.POST_DIFFICULTY_TEXT_REQUEST });
  return axios
    .post(`${API_KEY}ai/readability/categorize/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      logger.log('postDifficultyTextResponse:', res);
      dispatch({ type: types.POST_DIFFICULTY_TEXT_SUCCESS, payload: res });
      return res;
    })
    .catch((err) => {
      logger.error('postDifficultyTextError:', err);
      dispatch({ type: types.POST_DIFFICULTY_TEXT_FAILURE, payload: err });
      throw err;
    });
};
// 7(b). Post Grading Text
export const postGradingText = (payload, token) => (dispatch) => {
  // logger.log('postGradingTextPayload:', payload, token);
  dispatch({ type: types.POST_GRADING_TEXT_REQUEST });
  return axios
    .post(`${API_KEY}ai/readability/score/stats/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('postGradingTextResponse:', res);
      dispatch({ type: types.POST_GRADING_TEXT_SUCCESS, payload: res });
      return res;
    })
    .catch((err) => {
      // logger.error('postGradingTextError:', err);
      dispatch({ type: types.POST_GRADING_TEXT_FAILURE, payload: err });
      throw err;
    });
};
// 7(c). Post Grammar Text
export const postGrammarText = (payload, token) => (dispatch) => {
  logger.log('postGrammarTextPayload:', payload, token);
  dispatch({ type: types.POST_GRAMMAR_TEXT_REQUEST });
  return axios
    .post(`${API_KEY}ai/grammar/spelling/checks/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      logger.log('postGrammarTextResponse:', res);
      dispatch({ type: types.POST_GRAMMAR_TEXT_SUCCESS, payload: res });
      return res;
    })
    .catch((err) => {
      logger.error('postGrammarTextError:', err);
      dispatch({ type: types.POST_GRAMMAR_TEXT_FAILURE, payload: err });
      throw err;
    });
};
// 7(d). Post Rewriting Text
export const postRewritingText = (payload, token) => (dispatch) => {
  // logger.log('postRewritingTextPayload:', payload, token);
  dispatch({ type: types.POST_REWRITING_TEXT_REQUEST });
  return axios
    .post(`${API_KEY}ai/rewriting/suggestion/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      logger.log('postRewritingTextResponse:', res);
      dispatch({ type: types.POST_REWRITING_TEXT_SUCCESS, payload: res });
      return res;
    })
    .catch((err) => {
      logger.error('postRewritingTextError:', err);
      dispatch({ type: types.POST_REWRITING_TEXT_FAILURE, payload: err });
      throw err;
    });
};

// 7(e). Upload file for magic write
export const uploadMagicWriteFile = (payload, token) => (dispatch) => {
  // logger.log('uploadMagicWriteFilePayload:', payload, token);
  const { formData } = payload;
  dispatch({ type: types.UPLOAD_MAGIC_WRITE_FILE_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}upload/ai/readability/file/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token.access}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      logger.log('uploadMagicWriteFileResponse:', res);
      dispatch({ type: types.UPLOAD_MAGIC_WRITE_FILE_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('uploadMagicWriteFileError:', err);
      dispatch({ type: types.UPLOAD_MAGIC_WRITE_FILE_FAILURE, payload: err });
      throw err;
    });
};

// 7(f). Get All Documents
export const getAllMagicWriteDocs = (token) => (dispatch) => {
  dispatch({ type: types.GET_ALL_MAGIC_WRITE_DOCS_REQUEST });
  return axios
    .get(`${API_KEY}get/ai/readability/file/?docs_type=ai_readability`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      logger.log('getAllMagicWriteDocsResponse:', res.data);
      dispatch({ type: types.GET_ALL_MAGIC_WRITE_DOCS_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      logger.log('getAllMagicWriteDocsError:', err);
      dispatch({ type: types.GET_ALL_MAGIC_WRITE_DOCS_FAILURE });
      throw err;
    });
};

// 7(g). Get Single Document
export const getSingleMagicWriteDoc = (payload, token) => (dispatch) => {
  const { docs_id } = payload;
  // logger.log('getSingleMagicWriteDocPayload:', docs_id, token);
  dispatch({ type: types.GET_SINGLE_MAGIC_WRITE_DOC_REQUEST });
  return axios
    .get(`${API_KEY}get/ai/readability/file/?docs_type=ai_readability&docs_id=${docs_id}`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('getSingleMagicWriteDocResponse:', res.data);
      dispatch({ type: types.GET_SINGLE_MAGIC_WRITE_DOC_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      // logger.log('getSingleMagicWriteDocError:', err);
      dispatch({ type: types.GET_SINGLE_MAGIC_WRITE_DOC_FAILURE });
      throw err;
    });
};

// 7(h). Edit Document
export const editMagicWriteDoc = (payload, token) => (dispatch) => {
  logger.log("editMagicWriteDocPayload:", payload, token);
  dispatch({ type: types.EDIT_MAGIC_WRITE_DOC_REQUEST });
  return axios
    .put(`${API_KEY}update/readablity/response/`, payload, {
      headers: {
        Authorization: `Bearer ${token.access}`,
        'Content-Type': 'multipart/form-data',
      },
    })
    .then((res) => {
      // logger.log('editMagicWriteDocResponse:', res.data);
      dispatch({ type: types.EDIT_MAGIC_WRITE_DOC_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      logger.log('editMagicWriteDocError:', err);
      dispatch({ type: types.EDIT_MAGIC_WRITE_DOC_FAILURE });
      throw err;
    });
};

// 7(i). Save Document
export const saveMagicWriteDoc = (payload, token) => (dispatch) => {
  logger.log('saveMagicWriteDocPayload:', payload, token);

  dispatch({ type: types.SAVE_MAGIC_WRITE_DOC_REQUEST });
  return axios
    .post(`${API_KEY}save/ai/readability/text/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      logger.log('saveMagicWriteDocResponse:', res);
      dispatch({ type: types.SAVE_MAGIC_WRITE_DOC_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      logger.log('saveMagicWriteDocError:', err);
      dispatch({ type: types.SAVE_MAGIC_WRITE_DOC_FAILURE, payload: err });
      throw err;
    });
};

// 7(j). Magic write limit
export const getMagicWriteLimit = (token) => (dispatch) => {
  dispatch({ type: types.MAGIC_WRITE_LIMIT_REQUEST });
  return axios
    .get(`${API_KEY}get/daily/ai/readability/free/credits/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      logger.log('getMagicWriteLimitResponse:', res.data);
      dispatch({ type: types.MAGIC_WRITE_LIMIT_SUCCESS, payload: res.data });
      return res;
    })
    .catch((err) => {
      logger.log('getMagicWriteLimitError:', err);
      dispatch({ type: types.MAGIC_WRITE_LIMIT_FAILURE });
      throw err;
    });
};

// 7(k). Magic write reset edtior
export const resetMagicWriteEditor = () => (dispatch) => {
  dispatch({ type: types.RESET_MAGIC_WRITE_EDITOR });
};

// 7(l). Magic write RewriteAllPara
export const postRewriteAllPara = (payload, token) => dispatch => {
  logger.log('postRewriteAllPara:', payload, token);
  dispatch({ type: types.REWRITE_ALL_PARA_REQUEST });
  return axios
    .post(`${API_KEY}ai/rewrite/sentence/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      logger.log('postRewriteAllParaRes:', res);
      dispatch({ type: types.REWRITE_ALL_PARA_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      logger.log('postRewriteAllParaError:', err);
      dispatch({ type: types.REWRITE_ALL_PARA_FAILURE, payload: err });
      throw err;
    });
};

// ------------------------------------------------------------------------------------------------------------
// 8. Resume Builder
// ------------------------------------------------------------------------------------------------------------

// 8(a). Get All Resume
export const getAllResumes = (token) => dispatch => {
  dispatch({ type: types.GET_ALL_RESUME_REQUEST });
  return axios
    .get(`${API_KEY}get/tools/data/?docs_type=resume_data`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      logger.log('getAllResumesResponse:', res.data);
      dispatch({ type: types.GET_ALL_RESUME_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      logger.log('getAllResumesError:', err);
      dispatch({ type: types.GET_ALL_RESUME_FAILURE, payload: err });
      throw err;
    });
};

// 8(b). Delete Resume
export const deleteResume = (resumeId, token) => dispatch => {
  dispatch({ type: types.DELETE_RESUME_REQUEST });
  return axios
    .delete(`${API_KEY}resume/${resumeId}`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      dispatch({ type: types.DELETE_RESUME_SUCCESS, payload: resumeId });
      return res;
    })
    .catch(err => {
      dispatch({ type: types.DELETE_RESUME_FAILURE, payload: err });
      throw err;
    });
};
// 8(c). Get All Resume Templates
export const getAllTemplates = (token) => dispatch => {
  dispatch({ type: types.GET_ALL_RESUME_TEMPLATES_REQUEST });
  return axios
    .get(`${API_KEY}resume/templates`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      dispatch({ type: types.GET_ALL_RESUME_TEMPLATES_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      dispatch({ type: types.GET_ALL_RESUME_TEMPLATES_FAILURE, payload: err });
      throw err;
    });
};

// 8(d). Update Resume
export const updateResume = ( payload, token) => dispatch => {
  logger.log('updateResumePayload:', payload, token);
  dispatch({ type: types.UPDATE_RESUME_REQUEST });
  return axios
    .put(`${API_KEY}update/resume/json/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      logger.log('updateResumeResponse:', res);
      dispatch({ type: types.UPDATE_RESUME_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      logger.error('updateResumeError:', err);
      dispatch({ type: types.UPDATE_RESUME_FAILURE, payload: err });
      throw err;
    });
};
// 8(e). Save Resume
export const saveResume = (payload, token) => dispatch => {
  dispatch({ type: types.SAVE_RESUME_DATA_REQUEST });
  return axios
    .post(`${API_KEY}resume/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      dispatch({ type: types.SAVE_RESUME_DATA_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      dispatch({ type: types.SAVE_RESUME_DATA_FAILURE, payload: err });
      throw err;
    });
};
// 8(f). Get Linkedin Json
export const getLinkedInJson = (token) => dispatch => {
  dispatch({ type: types.GET_LINKEDIN_JSON_REQUEST });
  return axios
    .get(`${API_KEY}linkedin/profile`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      dispatch({ type: types.GET_LINKEDIN_JSON_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      dispatch({ type: types.GET_LINKEDIN_JSON_FAILURE, payload: err });
      throw err;
    });
};

// 8(g). Get uploaded resume json
export const getUploadedResumeJson = (formData, token) => dispatch => {

  dispatch({ type: types.GET_UPLOADED_RESUME_JSON_REQUEST });
  return axios
    .post(`${API_KEY}generate/resume/json/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      logger.log('getUploadedResumeJsonResponse:', res.data);
      dispatch({ type: types.GET_UPLOADED_RESUME_JSON_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      logger.error('getUploadedResumeJsonError:', err);
      dispatch({ type: types.GET_UPLOADED_RESUME_JSON_FAILURE, payload: err });
      throw err;
    });
};
// 8(h). Save Resume Data
export const saveResumeData = (payload, token) => dispatch => {
  dispatch({ type: types.SAVE_RESUME_DATA_REQUEST });
  return axios
    .post(`${API_KEY}save/resume/data/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then(res => {
      logger.log('saveResumeDataResponse:', res.data);
      dispatch({ type: types.SAVE_RESUME_DATA_SUCCESS, payload: res.data });
      return res;
    })
    .catch(err => {
      logger.error('saveResumeDataError:', err);
      dispatch({ type: types.SAVE_RESUME_DATA_FAILURE, payload: err });
      throw err;
    });
};



// ------------------------------------------------------------------------------------------------------------
// COMMON GET ALL FILES API
// ------------------------------------------------------------------------------------------------------------

// Get all Templates
export const getAllTemp = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { token, key, tempType } = payload;
  dispatch({ type: types.GET_ALL_TEMP_REQUEST });
  const endpoint =
    tempType && tempType !== ''
      ? `${API_KEY}get/all/templates/?template_type=${key}&template_brightness=${tempType}`
      : `${API_KEY}get/all/templates/?template_type=${key}`;

  return axios
    .get(endpoint, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      // logger.log('getAllResponse:', res.data);
      dispatch({ type: types.GET_ALL_TEMP_SUCCESS, payload: { data: res.data, key: key } });
      return res;
    })
    .catch((err) => {
      // logger.log('getAllError:', err);
      dispatch({ type: types.GET_ALL_TEMP_FAILURE });
      throw err;
    });
};

// Get all Files
export const getAllPaidToolFiles = (payload) => (dispatch) => {
  const { toolName, docs_id, token } = payload;
  dispatch({ type: types.GET_ALL_PAID_TOOL_FILES_REQUEST });
  return axios
    .get(`${API_KEY}get/tools/data/?docs_type=${toolName}&docs_id=${docs_id}`, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('getAllPaidToolFilesResponse:', res);
      dispatch({
        type: types.GET_ALL_PAID_TOOL_FILES_SUCCESS,
        payload: { data: res.data, toolName: toolName },
      });
      return res;
    })
    .catch((err) => {
      // logger.log('getAllPaidToolFilesError:', err);
      dispatch({ type: types.GET_ALL_PAID_TOOL_FILES_FAILURE });
    });
};

// ------------------------------------------------------------------------------------------------------------
// COMMON DELTE SINGLE/MULTIPLE FILES API
// ------------------------------------------------------------------------------------------------------------

// Delete single/multiple Files
// Delete single/multiple Files
export const deletePaidToolFiles = (payload) => (dispatch) => {
  const { tools_data_id, token, filetype } = payload;

  // Ensure tools_data_id is always an array
  const idArray = Array.isArray(tools_data_id) ? tools_data_id : [tools_data_id];
  const paidToolsId = JSON.stringify(idArray); // ["id1", "id2", ...]

  // Build query string manually to preserve array formatting
  const queryString = `tools_data_id=${paidToolsId}&filetype=${filetype}`;
  const fullUrl = `${API_KEY}delete/tools/data/?${queryString}`;

  logger.log("Final DELETE URL:", fullUrl);

  dispatch({ type: types.DELETE_PAID_TOOL_FILES_REQUEST });

  const options = {
    method: 'DELETE',
    url: fullUrl,
    headers: {
      Authorization: `Bearer ${token.access}`,
    },
  };

  return axios
    .request(options)
    .then((res) => {
      logger.log('deletePaidToolFiles SUCCESS:', res);
      dispatch({ type: types.DELETE_PAID_TOOL_FILES_SUCCESS });
      return res;
    })
    .catch((err) => {
      logger.error('deletePaidToolFiles ERROR:', err?.response || err);
      dispatch({ type: types.DELETE_PAID_TOOL_FILES_FAILURE });
      throw err;
    });
};




// -----------------------------------------------------------------------------
// FREE TOOLS
// -----------------------------------------------------------------------------

export const barcodeScanner = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.BARCODE_SCANNER_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}barcode/reader/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('barcodeScannerResponse:', res);
      dispatch({ type: types.BARCODE_SCANNER_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('barcodeScannerError:', err);
      dispatch({ type: types.BARCODE_SCANNER_FAILURE });
      throw err;
    });
};

export const pdfSplitter = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.PDF_SPLITTER_REQUEST });
  return axios
    .post(`${API_KEY}split/pdf/`, formData, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('splitPdfResponse:', res);
      dispatch({ type: types.PDF_SPLITTER_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('splitPdfError:', err);
      dispatch({ type: types.PDF_SPLITTER_FAILURE });
      throw err;
    });
};

export const compressPdf = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.COMPRESS_PDF_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}compress/pdf/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('compressPdfResponse:', res);
      dispatch({ type: types.COMPRESS_PDF_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('compressPdfError:', err);
      dispatch({ type: types.COMPRESS_PDF_FAILURE });
      throw err;
    });
};

export const mergePdf = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.MERGE_PDF_REQUEST });
  return axios
    .post(`${API_KEY}merge/pdf/`, formData, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('mergePdfResponse:', res);
      dispatch({ type: types.MERGE_PDF_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('mergePdfError:', err);
      dispatch({ type: types.MERGE_PDF_FAILURE });
      throw err;
    });
};

export const pdfToJpg = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.PDF_TO_JPG_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}pdf/jpg/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('pdfToJpgResponse:', res);
      dispatch({ type: types.PDF_TO_JPG_REQUEST });
      return res;
    })
    .catch((err) => {
      // logger.log('pdfToJpgError:', err);
      dispatch({ type: types.PDF_TO_JPG_REQUEST });
      throw err;
    });
};

export const docstopdf = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.DOCS_TO_PDF_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}docs/pdf/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('docs to pdf Response:', res);
      dispatch({ type: types.DOCS_TO_PDF_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('docs to pdf Error:', err);
      dispatch({ type: types.DOCS_TO_PDF_FAILURE });
      throw err;
    });
};

export const pdfToBase64 = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.PDF_BASE64_STRING_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}pdf/base64/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('pdfToBase64Response:', res);
      dispatch({ type: types.PDF_BASE64_STRING_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('pdfToBase64Error:', err);
      dispatch({ type: types.PDF_BASE64_STRING_FAILURE });
      throw err;
    });
};

export const base64ToPdf = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.BASE64_STRING_TO_PDF_REQUEST });
  return axios
    .post(`${API_KEY}base64/pdf/`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    })
    .then((res) => {
      // logger.log('base64ToPdfResponse:', res);
      dispatch({ type: types.BASE64_STRING_TO_PDF_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('base64ToPdfError:', err);
      dispatch({ type: types.BASE64_STRING_TO_PDF_FAILURE });
      throw err;
    });
};

export const imageToPdf = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.IMAGE_TO_PDF_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}image/pdf/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('imageToPdfResponse:', res);
      dispatch({ type: types.IMAGE_TO_PDF_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('imageToPdfError:', err);
      dispatch({ type: types.IMAGE_TO_PDF_FAILURE });
      throw err;
    });
};

// Handle Text
export const handleTextRequest = () => ({
  type: types.HANDEL_TEXT_REQUEST,
});

export const handleTextSuccess = () => ({
  type: types.HANDEL_TEXT_SUCCESS,
});

export const handleTextFailure = () => ({
  type: types.HANDEL_TEXT_FAILURE,
});

export const handleText = (text) => ({
  type: types.HANDEL_TEXT_SUCCESS,
  payload: text,
});

// Action
export const textToPdf = (payload, token) => (dispatch) => {
  dispatch({ type: types.TEXT_TO_PDF_REQUEST });
  // logger.log("payloaddata",payload, token)
  return axios
    .post(`${API_KEY}text/pdf/`, payload, {
      headers: {
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('textToPdfResponse:', res);
      dispatch({ type: types.TEXT_TO_PDF_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('textToPdfErr:', err);
      dispatch({ type: types.TEXT_TO_PDF_FAILURE });
      throw err;
    });
};

export const zipExtractor = (payload) => (dispatch) => {
  // eslint-disable-next-line no-shadow
  const { formData, token } = payload;
  dispatch({ type: types.ZIP_EXTRACTOR_REQUEST });
  const options = {
    method: 'POST',
    url: `${API_KEY}zip/unzip/`,
    data: formData,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  };
  return axios(options)
    .then((res) => {
      // logger.log('zipExtractorResponse:', res);
      dispatch({ type: types.ZIP_EXTRACTOR_SUCCESS });
      return res;
    })
    .catch((err) => {
      // logger.log('zipExtractorError:', err);
      dispatch({ type: types.ZIP_EXTRACTOR_FAILURE });
      throw err;
    });
};

// AI IMAGE GENERATOR
export const aiImageGenerator = (payload, token) => (dispatch) => {
  // logger.log('payload:', payload);
  dispatch({ type: types.AI_IMAGE_GENERATOR_REQUEST });
  return axios
    .post(`${API_KEY}generate/image/`, payload, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.access}`,
      },
    })
    .then((res) => {
      // logger.log('aiImageGeneratorSuccess:', res);
      dispatch({ type: types.AI_IMAGE_GENERATOR_SUCCESS, payload: res });
      return res;
    })
    .catch((err) => {
      // logger.log('aiImageGeneratorError:', err);
      dispatch({ type: types.AI_IMAGE_GENERATOR_FAILURE });
      throw err;
    });
};
