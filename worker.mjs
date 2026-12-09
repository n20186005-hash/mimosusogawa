import { siteOrigin } from './site-origin.mjs';

const productionHost = new URL(siteOrigin).hostname;

export default {
  fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === productionHost && url.protocol === 'http:') {
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
