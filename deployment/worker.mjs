const releaseOrigin = 'https://raw.githubusercontent.com/Lizveigab/ortho-alpha-site/6d999b7833ba57b7c8f77a3eff40738344d88f91/';
const productionHost = 'www.orthoalpha.com.br';
const assetPrefix = '/ortho-alpha-v2/assets/';
const pageFiles = new Map([["/","deployment/site/index.html"],["/sobre","deployment/site/sobre.html"],["/medicos","deployment/site/medicos.html"],["/especialidades","deployment/site/especialidades.html"],["/cirurgias","deployment/site/cirurgias.html"],["/blog","deployment/site/blog.html"],["/orientacoes","deployment/site/orientacoes.html"],["/contato","deployment/site/contato.html"],["/medicos/gabriel-abib","deployment/site/medicos/gabriel-abib.html"],["/medicos/ricardo-queiroz","deployment/site/medicos/ricardo-queiroz.html"],["/especialidades/artroscopia","deployment/site/especialidades/artroscopia.html"],["/especialidades/reconstrucao-ligamentar","deployment/site/especialidades/reconstrucao-ligamentar.html"],["/especialidades/cirurgia-menisco","deployment/site/especialidades/cirurgia-menisco.html"],["/especialidades/protese-joelho","deployment/site/especialidades/protese-joelho.html"],["/especialidades/medicina-regenerativa","deployment/site/especialidades/medicina-regenerativa.html"],["/especialidades/prp","deployment/site/especialidades/prp.html"],["/especialidades/bloqueios-infiltracoes","deployment/site/especialidades/bloqueios-infiltracoes.html"],["/blog/dor-no-joelho-quando-procurar","deployment/site/blog/dor-no-joelho-quando-procurar.html"],["/blog/lca-quando-definir-tratamento","deployment/site/blog/lca-quando-definir-tratamento.html"],["/blog/lesao-menisco-cirurgia","deployment/site/blog/lesao-menisco-cirurgia.html"],["/blog/protese-joelho-duvidas","deployment/site/blog/protese-joelho-duvidas.html"]]);
const assetMime = {
  js:'text/javascript; charset=utf-8',
  css:'text/css; charset=utf-8',
  svg:'image/svg+xml',
  webp:'image/webp',
  png:'image/png',
  jpg:'image/jpeg',
  jpeg:'image/jpeg',
  ico:'image/x-icon',
  avif:'image/avif',
  woff2:'font/woff2',
  mp4:'video/mp4',
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const onProduction = url.hostname === productionHost;
    const legacy = () => onProduction
      ? fetch(request)
      : Response.redirect(new URL('https://' + productionHost + url.pathname + url.search), 302);

    if (request.method !== 'GET' && request.method !== 'HEAD') return legacy();

    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const page = pageFiles.get(pathname);
    let file = page;
    let type = 'text/html; charset=utf-8';
    if (!file && url.pathname.startsWith(assetPrefix)) {
      const asset = url.pathname.slice(assetPrefix.length);
      type = assetMime[asset.split('.').pop()];
      if (!type || !/^[\w.-]+(?:\/[\w.-]+)*$/.test(asset) || asset.split('/').some(part => part === '.' || part === '..')) {
        return new Response('Arquivo não encontrado', {status:404});
      }
      file = /^index-[\w-]+\.(js|css)$/.test(asset) ? 'deployment/site/assets/' + asset : 'assets/' + asset;
    }
    if (!file) return legacy();
    if (page && pathname !== url.pathname) {
      url.pathname = pathname;
      return Response.redirect(url, 308);
    }

    try {
      const upstream = await fetch(new URL(file, releaseOrigin), {
        method: request.method,
        cf: {cacheEverything:true,cacheTtlByStatus:{'200-299':86400,'400-599':0}},
      });
      if (!upstream.ok) return page ? legacy() : new Response(null, {status: upstream.status === 404 ? 404 : 502});
      const headers = new Headers({
        'content-type': type,
        'cache-control': page ? 'public, max-age=120' : 'public, max-age=86400',
        'x-content-type-options': 'nosniff',
        'x-ortho-release': 'v2',
      });
      if (!onProduction) headers.set('x-robots-tag','noindex, nofollow');
      return new Response(upstream.body, {headers});
    } catch {
      return page ? legacy() : new Response(null, {status:502});
    }
  },
};
