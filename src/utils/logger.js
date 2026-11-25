const ENV_TYPE = Number(import.meta.env.VITE_ENV_TYPE);
const isProd = ENV_TYPE === 3;
export const logger = {
  log: (...args) => !isProd && console.log(...args),
  warn: (...args) => !isProd && console.warn(...args),
  error: (...args) => !isProd && console.error(...args),
  info: (...args) => !isProd && console.info(...args),
};
