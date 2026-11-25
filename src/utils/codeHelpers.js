// utils/codeHelpers.ts
import hljs from 'highlight.js';

/**
 * Pull `lang` & `code` out of a markdown ``` block.
 * If not present, return the whole string & lang = undefined (=> auto-detect).
 */
export const extractCodeData = (raw) => {
  if (!raw || typeof raw !== 'string') return { lang: undefined, code: '' };

  // ```python\n ...code... \n```
  const mdBlock = raw.match(/```(\w+)?\s*([\s\S]*?)```/m);
  if (mdBlock) {
    return { lang: mdBlock[1], code: mdBlock[2].trim() };
  }
  return { lang: undefined, code: raw };
};

/** When no lang, ask highlight.js to guess one */
export const detectLanguage = (code) =>
  hljs.highlightAuto(code).language || 'text';
