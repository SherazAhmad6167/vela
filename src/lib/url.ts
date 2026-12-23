/**
 * A path inside this site, with the folder the site is hosted in put in front.
 * The folder comes from `base` in astro.config.mjs: "/" on velaie.web.app, "/demo/vela/v1/" on technoverse.ie.
 *   url('avatars/onboarding.mp4') -> "/avatars/onboarding.mp4" or "/demo/vela/v1/avatars/onboarding.mp4"
 *   url() -> the site's home page
 */
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}${path.replace(/^\//, '')}`;
