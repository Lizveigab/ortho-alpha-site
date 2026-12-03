import {cp, mkdir, readFile, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {build, createServer} from 'vite';

const mode = 'production-site';
const origin = 'https://www.orthoalpha.com.br';
const assetBase = '/ortho-alpha-v2/';
const outDir = '../deployment/site';

await build({mode, base: assetBase, build: {outDir, emptyOutDir:true, assetsDir:'assets'}});
const template = await readFile(join(outDir, 'index.html'), 'utf8');
const vite = await createServer({mode, base: assetBase, server: {middlewareMode:true, watch:null}, optimizeDeps:{noDiscovery:true,include:[]}, appType:'custom'});
const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const tags = ['GTM-NKCFKT2F', 'GTM-TL2NJ4FJ'];
const trackingHead = tags.map(id => `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');</script>`).join('');
const trackingBody = tags.map(id => `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${id}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`).join('');

try {
  const {App, productionRoutes} = await vite.ssrLoadModule('/src/reference.jsx');
  const {pageMetadata} = await vite.ssrLoadModule('/src/route-seo.jsx');
  for (const route of productionRoutes) {
    const {title, description} = pageMetadata(route);
    const canonical = origin + route;
    const html = template
      .replace('<meta name="robots" content="noindex,nofollow"/>', '<meta name="robots" content="index,follow"/>')
      .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escape(description)}">`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escape(title)}">`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escape(description)}">`)
      .replaceAll('https://lizveigab.github.io/ortho-alpha-site/react/', origin+assetBase)
      .replaceAll('/ortho-alpha-site/react/', assetBase)
      .replace('</head>', `<link rel="canonical" href="${canonical}"><meta property="og:url" content="${canonical}">${trackingHead}</head>`)
      .replace('<body>', '<body>'+trackingBody)
      .replace('<div id="root"></div>', () => `<div id="root">${renderToString(React.createElement(App, {initialRoute:route}))}</div>`);
    const file = join(outDir, route==='/'?'index.html':route.slice(1)+'.html');
    await mkdir(dirname(file), {recursive:true});
    await writeFile(file, html);
  }
  await writeFile(join(outDir, 'routes.json'), JSON.stringify(productionRoutes)+'\n');
} finally {
  await vite.close();
}

await cp('../assets', join(outDir,'assets'), {recursive:true});
