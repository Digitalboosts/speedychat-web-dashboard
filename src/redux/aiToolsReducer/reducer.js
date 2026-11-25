import * as types from './actionType';

const initialState = {
  isLoading: false,
  isError: false,
  textEditerText: '',
  summaryAllFiles: [],
  resumeAllFiles: [],
  pptAllFiles: [],
  humanizeContentAllFiles: [],
  undetectableSeoAllFiles: [],
  scannedToTextAllFiles: [],
  scannedToNativeAllFiles: [],
  resumeTemp: [],
  pptTemp: [],
  magicWriteAllDocuments: [],
  magicWriteLimit: null,
  magicWriteSingleDocument: null,
  magicWriteDocument: null,
  linkedinJson: null,
  uploadedResumeJson: null,
  resumeTemplates: [],
  summarizerPromptNames: [],
};

const reducer = (
  // eslint-disable-next-line default-param-last
  state = initialState,
  action
) => {
  const { type, payload } = action;
  switch (type) {
    // -----------------------------------------------------------------------------
    // PAID TOOLS
    // -----------------------------------------------------------------------------

    // 1.Summarizer: FILE
    case types.UPLOAD_SUMMARIZER_FILE_REQUEST:
      return { ...state, isLoading: true };
    case types.UPLOAD_SUMMARIZER_FILE_SUCCESS:
      return { ...state, isLoading: false };
    case types.UPLOAD_SUMMARIZER_FILE_FAILURE:
      return { ...state, isLoading: false };

    // 1.Summarizer: TEXT
    case types.UPLOAD_SUMMARIZER_TEXT_REQUEST:
      return { ...state, isLoading: true };
    case types.UPLOAD_SUMMARIZER_TEXT_SUCCESS:
      return { ...state, isLoading: false };
    case types.UPLOAD_SUMMARIZER_TEXT_FAILURE:
      return { ...state, isLoading: false };
    // Summarizer Prompt Names
    case types.GET_SUMMARIZER_PROMPT_NAMES_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_SUMMARIZER_PROMPT_NAMES_SUCCESS:
      return { ...state, isLoading: false, summarizerPromptNames: payload };
    case types.GET_SUMMARIZER_PROMPT_NAMES_FAILURE:
      return { ...state, isLoading: false, isError: true };
    // 2(a).PPT Generator
    case types.POST_PPT_DETAILS_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_PPT_DETAILS_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_PPT_DETAILS_FAILURE:
      return { ...state, isLoading: false };

    // 2(b).PPT Image Generator
    case types.POST_PPT_IMAGE_DETAILS_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_PPT_IMAGE_DETAILS_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_PPT_IMAGE_DETAILS_FAILURE:
      return { ...state, isLoading: false };

    // 2(c). Post Generated PPT Details
    case types.POST_GENERATED_PPT_DETAILS_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_GENERATED_PPT_DETAILS_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_GENERATED_PPT_DETAILS_FAILURE:
      return { ...state, isLoading: false };

    // 2(d). Post Generated PPT File
    case types.POST_GENERATED_PPT_FILE_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_GENERATED_PPT_FILE_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_GENERATED_PPT_FILE_FAILURE:
      return { ...state, isLoading: false };

    // 3.MAKE HUMANIZED CONTENT
    case types.MAKE_HUMANIZED_CONTENT_REQUEST:
      return { ...state, isLoading: true };
    case types.MAKE_HUMANIZED_CONTENT_SUCCESS:
      return { ...state, isLoading: false };
    case types.MAKE_HUMANIZED_CONTENT_FAILURE:
      return { ...state, isLoading: false };

    // 4.Assured SEO
    case types.PERFORM_UNDETECTABLE_SEO_REQUEST:
      return { ...state, isLoading: true };
    case types.PERFORM_UNDETECTABLE_SEO_SUCCESS:
      return { ...state, isLoading: false };
    case types.PERFORM_UNDETECTABLE_SEO_FAILURE:
      return { ...state, isLoading: false };

    // 5.Scanned To Text
    case types.UPLOAD_SCANNED_TO_TEXT_REQUEST:
      return { ...state, isLoading: true };
    case types.UPLOAD_SCANNED_TO_TEXT_SUCCESS:
      return { ...state, isLoading: false };
    case types.UPLOAD_SCANNED_TO_TEXT_FAILURE:
      return { ...state, isLoading: false };

    // 6.Scanned To Native
    case types.UPLOAD_SCANNED_TO_NATIVE_REQUEST:
      return { ...state, isLoading: true };
    case types.UPLOAD_SCANNED_TO_NATIVE_SUCCESS:
      return { ...state, isLoading: false };
    case types.UPLOAD_SCANNED_TO_NATIVE_FAILURE:
      return { ...state, isLoading: false };

    // 7.Magic Write

    // 7(a).Post Difficulty Text
    case types.POST_DIFFICULTY_TEXT_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_DIFFICULTY_TEXT_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_DIFFICULTY_TEXT_FAILURE:
      return { ...state, isLoading: false };

    // 7(b). Post Grading Text
    case types.POST_GRADING_TEXT_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_GRADING_TEXT_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_GRADING_TEXT_FAILURE:
      return { ...state, isLoading: false };

    // 7(c). Post Grammar Text
    case types.POST_GRAMMAR_TEXT_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_GRAMMAR_TEXT_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_GRAMMAR_TEXT_FAILURE:
      return { ...state, isLoading: false };

    // 7(d). Post Rewriting Text
    case types.POST_REWRITING_TEXT_REQUEST:
      return { ...state, isLoading: true };
    case types.POST_REWRITING_TEXT_SUCCESS:
      return { ...state, isLoading: false };
    case types.POST_REWRITING_TEXT_FAILURE:
      return { ...state, isLoading: false };

    // 7(e). Upload file for magic write
    case types.UPLOAD_MAGIC_WRITE_FILE_REQUEST:
      return { ...state, isLoading: true };
    case types.UPLOAD_MAGIC_WRITE_FILE_SUCCESS:
      return { ...state, isLoading: false, magicWriteDocument: payload };
    case types.UPLOAD_MAGIC_WRITE_FILE_FAILURE:
      return { ...state, isLoading: false };

    // 7(f). Get All Documents
    case types.GET_ALL_MAGIC_WRITE_DOCS_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_ALL_MAGIC_WRITE_DOCS_SUCCESS:
      return { ...state, isLoading: false, magicWriteAllDocuments: payload.data };
    case types.GET_ALL_MAGIC_WRITE_DOCS_FAILURE:
      return { ...state, isLoading: false };

    // 7(g). Get Single Document
    case types.GET_SINGLE_MAGIC_WRITE_DOC_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_SINGLE_MAGIC_WRITE_DOC_SUCCESS:
      return { ...state, isLoading: false };
    case types.GET_SINGLE_MAGIC_WRITE_DOC_FAILURE:
      return { ...state, isLoading: false };

    // 7(h). Edit Document
    case types.EDIT_MAGIC_WRITE_DOC_REQUEST:
      return { ...state, isLoading: true };
    case types.EDIT_MAGIC_WRITE_DOC_SUCCESS:
      return { ...state, isLoading: false };
    case types.EDIT_MAGIC_WRITE_DOC_FAILURE:
      return { ...state, isLoading: false };

    // 7(i). Save Document
    case types.SAVE_MAGIC_WRITE_DOC_REQUEST:
      return { ...state, isLoading: true };
    case types.SAVE_MAGIC_WRITE_DOC_SUCCESS:
      return { ...state, isLoading: false };
    case types.SAVE_MAGIC_WRITE_DOC_FAILURE:
      return { ...state, isLoading: false };

    // 7(j). Magic write limit
    case types.MAGIC_WRITE_LIMIT_REQUEST:
      return { ...state, isLoading: true };
    case types.MAGIC_WRITE_LIMIT_SUCCESS:
      return { ...state, isLoading: false, magicWriteLimit: payload };
    case types.MAGIC_WRITE_LIMIT_FAILURE:
      return { ...state, isLoading: false };

    // 7(k). Magic write reset edtior
    case types.RESET_MAGIC_WRITE_EDITOR:
      return { ...state, isLoading: false, magicWriteDocument: null };

    // 7(l). Magic write RewriteAllPara
    case types.REWRITE_ALL_PARA_REQUEST:
      return { ...state, isLoading: true };
    case types.REWRITE_ALL_PARA_SUCCESS:
      return {
        ...state,
        isLoading: false,
      };
    case types.REWRITE_ALL_PARA_FAILURE:
      return { ...state, isLoading: false };

    //8. Resume Builder
    //8(a). Get All Resume
    case types.GET_ALL_RESUME_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_ALL_RESUME_SUCCESS:
      return { ...state, isLoading: false, resumeAllFiles: payload.data };
    case types.GET_ALL_RESUME_FAILURE:
      return { ...state, isLoading: false };
    // 8(b). Delete Resume
    case types.DELETE_RESUME_REQUEST:
      return { ...state, isLoading: true };
    case types.DELETE_RESUME_SUCCESS:
      return { ...state, isLoading: false };
    case types.DELETE_RESUME_FAILURE:
      return { ...state, isLoading: false };
    // 8(c). Get All Resume Templates
    case types.GET_ALL_RESUME_TEMPLATES_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_ALL_RESUME_TEMPLATES_SUCCESS:
      return { ...state, isLoading: false, resumeTemplates: payload.data };
    case types.GET_ALL_RESUME_TEMPLATES_FAILURE:
      return { ...state, isLoading: false };
    // 8(d). Update Resume
    case types.UPDATE_RESUME_REQUEST:
      return { ...state, isLoading: true };
    case types.UPDATE_RESUME_SUCCESS:
      return { ...state, isLoading: false };
    case types.UPDATE_RESUME_FAILURE:
      return { ...state, isLoading: false };
    // 8(e). Get Linkedin Json
    case types.GET_LINKEDIN_JSON_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_LINKEDIN_JSON_SUCCESS:
      return { ...state, isLoading: false, linkedinJson: payload.data };
    case types.GET_LINKEDIN_JSON_FAILURE:
      return { ...state, isLoading: false };

    // 8(f). Get Uploaded Resume JSON
    case types.GET_UPLOADED_RESUME_JSON_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_UPLOADED_RESUME_JSON_SUCCESS:
      return { ...state, isLoading: false, uploadedResumeJson: payload.data };
    case types.GET_UPLOADED_RESUME_JSON_FAILURE:
      return { ...state, isLoading: false };
    // 8(g). Save Resume Data
    case types.SAVE_RESUME_DATA_REQUEST:
      return { ...state, isLoading: true };
    case types.SAVE_RESUME_DATA_SUCCESS:
      return { ...state, isLoading: false };
    case types.SAVE_RESUME_DATA_FAILURE:
      return { ...state, isLoading: false };

    // COMMON GET ALL FILES API
    case types.GET_ALL_PAID_TOOL_FILES_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_ALL_PAID_TOOL_FILES_SUCCESS:
      // eslint-disable-next-line no-case-declarations
      let finalPayload = null;

      if (payload.toolName === 'ppt_data') {
        finalPayload = { ...state, isLoading: false, pptAllFiles: payload.data };
      } else if (payload.toolName === 'summarizer') {
        finalPayload = {
          ...state,
          isLoading: false,
          summaryAllFiles: payload.data,
        };
      } else if (payload.toolName === 'scanned_to_text') {
        finalPayload = {
          ...state,
          isLoading: false,
          scannedToTextAllFiles: payload.data,
        };
      } else if (payload.toolName === 'scan_to_native') {
        finalPayload = {
          ...state,
          isLoading: false,
          scannedToNativeAllFiles: payload.data,
        };
      } else if (payload.toolName === 'humanized_content') {
        finalPayload = {
          ...state,
          isLoading: false,
          humanizeContentAllFiles: payload.data,
        };
      } else if (payload.toolName === 'assured_seo') {
        finalPayload = {
          ...state,
          isLoading: false,
          undetectableSeoAllFiles: payload.data,
        };
      }
      return finalPayload;
    case types.GET_ALL_PAID_TOOL_FILES_FAILURE:
      return { ...state, isLoading: false };

    // COMMON DELTE SINGLE/MULTIPLE FILES API
    case types.DELETE_PAID_TOOL_FILES_REQUEST:
      return { ...state, isLoading: true };
    case types.DELETE_PAID_TOOL_FILES_SUCCESS:
      return { ...state, isLoading: false };
    case types.DELETE_PAID_TOOL_FILES_FAILURE:
      return { ...state, isLoading: false };

    // GET ALL RESUME TEMPLATES
    case types.GET_ALL_TEMP_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_ALL_TEMP_SUCCESS:
      // eslint-disable-next-line no-case-declarations
      let finalTempPayload = null;
      if (payload.key === 'resume') {
        finalTempPayload = {
          ...state,
          isLoading: false,
          resumeTemp: payload.data.msg,
        };
      } else if (payload.key === 'ppt') {
        finalTempPayload = {
          ...state,
          isLoading: false,
          pptTemp: payload.data.data,
        };
      }
      return finalTempPayload;

    case types.GET_ALL_TEMP_FAILURE:
      return { ...state, isLoading: false };

    // UPLOADE OLD RESUME
    case types.UPLOAD_OLD_RESUME_REQUEST:
      return { ...state, isLoading: true };
    case types.UPLOAD_OLD_RESUME_SUCCESS:
      return { ...state, isLoading: false };
    case types.UPLOAD_OLD_RESUME_FAILURE:
      return { ...state, isLoading: false };

    // UPLOAD PREVIEW URL
    case types.GET_UPLOAD_PREVIEW_URL_REQUEST:
      return { ...state, isLoading: true };
    case types.GET_UPLOAD_PREVIEW_URL_SUCCESS:
      return { ...state, isLoading: false };
    case types.GET_UPLOAD_PREVIEW_URL_FAILURE:
      return { ...state, isLoading: false };

    // -----------------------------------------------------------------------------
    // FREE TOOLS
    // -----------------------------------------------------------------------------

    case types.BARCODE_SCANNER_REQUEST:
      // Handle BARCODE_SCANNER_REQUEST action
      return { ...state, isLoading: true };
    case types.BARCODE_SCANNER_SUCCESS:
      // Handle BARCODE_SCANNER_SUCCESS action
      return { ...state, isLoading: false };
    case types.BARCODE_SCANNER_FAILURE:
      // Handle BARCODE_SCANNER_FAILURE action
      return { ...state, isLoading: false };

    case types.PDF_SPLITTER_REQUEST:
      // Handle PDF_SPLITTER_REQUEST action
      return { ...state, isLoading: true };
    case types.PDF_SPLITTER_SUCCESS:
      // Handle PDF_SPLITTER_SUCCESS action
      return { ...state, isLoading: false };
    case types.PDF_SPLITTER_FAILURE:
      // Handle PDF_SPLITTER_FAILURE action
      return { ...state, isLoading: false };

    case types.COMPRESS_PDF_REQUEST:
      // Handle COMPRESS_PDF_REQUEST action
      return { ...state, isLoading: true };
    case types.COMPRESS_PDF_SUCCESS:
      // Handle COMPRESS_PDF_SUCCESS action
      return { ...state, isLoading: false };
    case types.COMPRESS_PDF_FAILURE:
      // Handle COMPRESS_PDF_FAILURE action
      return { ...state, isLoading: false };

    case types.MERGE_PDF_REQUEST:
      // Handle MERGE_PDF_REQUEST action
      return { ...state, isLoading: true };
    case types.MERGE_PDF_SUCCESS:
      // Handle MERGE_PDF_SUCCESS action
      return { ...state, isLoading: false };
    case types.MERGE_PDF_FAILURE:
      // Handle MERGE_PDF_FAILURE action
      return { ...state, isLoading: false };

    case types.PDF_TO_JPG_REQUEST:
      // Handle PDF_TO_JPG_REQUEST action
      return { ...state, isLoading: true };
    case types.PDF_TO_JPG_SUCCESS:
      // Handle PDF_TO_JPG_SUCCESS action
      return { ...state, isLoading: false };
    case types.PDF_TO_JPG_FAILURE:
      // Handle PDF_TO_JPG_FAILURE action
      return { ...state, isLoading: false };

    case types.PDF_ELECTRONICS_SIGN_REQUEST:
      // Handle PDF_ELECTRONICS_SIGN_REQUEST action
      return { ...state, isLoading: true };
    case types.PDF_ELECTRONICS_SIGN_SUCCESS:
      // Handle PDF_ELECTRONICS_SIGN_SUCCESS action
      return { ...state, isLoading: false };
    case types.PDF_ELECTRONICS_SIGN_FAILURE:
      // Handle PDF_ELECTRONICS_SIGN_FAILURE action
      return { ...state, isLoading: false };

    case types.PDF_BASE64_STRING_REQUEST:
      // Handle PDF_BASE64_STRING_REQUEST action
      return { ...state, isLoading: true };
    case types.PDF_BASE64_STRING_SUCCESS:
      // Handle PDF_BASE64_STRING_SUCCESS action
      return { ...state, isLoading: false };
    case types.PDF_BASE64_STRING_FAILURE:
      // Handle PDF_BASE64_STRING_FAILURE action
      return { ...state, isLoading: false };

    case types.BASE64_STRING_TO_PDF_REQUEST:
      // Handle BASE64_STRING_TO_PDF_REQUEST action
      return { ...state, isLoading: true };
    case types.BASE64_STRING_TO_PDF_SUCCESS:
      // Handle BASE64_STRING_TO_PDF_SUCCESS action
      return { ...state, isLoading: false };
    case types.BASE64_STRING_TO_PDF_FAILURE:
      // Handle BASE64_STRING_TO_PDF_FAILURE action
      return { ...state, isLoading: false };

    case types.IMAGE_TO_PDF_REQUEST:
      // Handle IMAGE_TO_PDF_REQUEST action
      return { ...state, isLoading: true };
    case types.IMAGE_TO_PDF_SUCCESS:
      // Handle IMAGE_TO_PDF_SUCCESS action
      return { ...state, isLoading: false };
    case types.IMAGE_TO_PDF_FAILURE:
      // Handle IMAGE_TO_PDF_FAILURE action
      return { ...state, isLoading: false };

    case types.HANDEL_TEXT_REQUEST:
      // Handle TEXT_TO_PDF_REQUEST action
      return { ...state, isLoading: true };
    case types.HANDEL_TEXT_SUCCESS:
      // Handle TEXT_TO_PDF_SUCCESS action
      return { ...state, isLoading: false, textEditerText: payload };
    case types.HANDEL_TEXT_FAILURE:
      // Handle TEXT_TO_PDF_FAILURE action
      return { ...state, isLoading: false };

    case types.TEXT_TO_PDF_REQUEST:
      // Handle TEXT_TO_PDF_REQUEST action
      return { ...state, isLoading: true };
    case types.TEXT_TO_PDF_SUCCESS:
      // Handle TEXT_TO_PDF_SUCCESS action
      return { ...state, isLoading: false };
    case types.TEXT_TO_PDF_FAILURE:
      // Handle TEXT_TO_PDF_FAILURE action
      return { ...state, isLoading: false };

    case types.DOCS_TO_PDF_REQUEST:
      // Handle TEXT_TO_PDF_REQUEST action
      return { ...state, isLoading: true };
    case types.DOCS_TO_PDF_SUCCESS:
      // Handle TEXT_TO_PDF_SUCCESS action
      return { ...state, isLoading: false };
    case types.DOCS_TO_PDF_FAILURE:
      // Handle TEXT_TO_PDF_FAILURE action
      return { ...state, isLoading: false };

    // ZIP EXTRACTOR TOOL
    case types.ZIP_EXTRACTOR_REQUEST:
      // Handle ZIP_EXTRACTOR_REQUEST action
      return { ...state, isLoading: true };
    case types.ZIP_EXTRACTOR_SUCCESS:
      // Handle ZIP_EXTRACTOR_SUCCESS action
      return { ...state, isLoading: false };
    case types.ZIP_EXTRACTOR_FAILURE:
      // Handle ZIP_EXTRACTOR_FAILURE action
      return { ...state, isLoading: false };

    // AI IMAGE GENERATOR
    case types.AI_IMAGE_GENERATOR_REQUEST:
      // Handle AI_IMAGE_GENERATOR_REQUEST action
      return { ...state, isLoading: true };
    case types.AI_IMAGE_GENERATOR_SUCCESS:
      // Handle AI_IMAGE_GENERATOR_SUCCESS action
      return { ...state, isLoading: false };
    case types.AI_IMAGE_GENERATOR_FAILURE:
      // Handle AI_IMAGE_GENERATOR_FAILURE action
      return { ...state, isLoading: false };

    // ------------------- Handle LOGOUT ------------------------------
    case types.LOGOUT:
      return initialState;

    default:
      return state;
  }
};

export { reducer };
