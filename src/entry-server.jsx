/* Used only at build time by scripts/prerender.mjs to turn each route into static HTML. */
import {renderToString} from 'react-dom/server';
import {StaticRouter} from 'react-router-dom/server';
import App from './App.jsx';
import {headTags} from './utils/head';
import {enabledRoutes} from './utils/routes';
import {seo, canIndex, pages} from './data/seo';

export const routes = enabledRoutes;
export {seo, canIndex, pages};

export function render(url) {
  return {
    html: renderToString(
      <StaticRouter location={url} future={{v7_startTransition: true, v7_relativeSplatPath: true}}><App/></StaticRouter>
    ),
    head: headTags(url)
  };
}
