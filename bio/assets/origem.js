/* Ortho Alpha · origem do contato
 * Guarda de qual anúncio a pessoa veio e põe um código curto na mensagem do WhatsApp,
 * para o CRM saber a origem. Não coleta nome, telefone nem dado de saúde.
 * Usado no site (www.orthoalpha.com.br) e na página /bio.
 * Para desligar tudo, basta deixar este arquivo vazio.
 */
(function () {
  try {
    var URL_CLIQUE = "https://api.kapso.ai/platform/v1/functions/fa1543cc-4397-4937-a5b2-98365b3c2056/invoke";
    var K = "oa_origem", campos = ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term"];
    var q = new URLSearchParams(location.search), d = null, veio = false;
    try { d = JSON.parse(localStorage.getItem(K)); } catch (e) {}
    if (d && (!/^OA-[A-HJ-NP-Z2-9]{6}$/.test(d.codigo) || Date.now() - d.em > 90 * 864e5)) d = null;
    campos.forEach(function (c) { if (q.get(c)) veio = true; });
    if (veio || !d) {
      var a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r = crypto.getRandomValues(new Uint8Array(6)), s = "";
      for (var i = 0; i < 6; i++) s += a[r[i] % 32];
      d = { codigo: "OA-" + s, em: Date.now(), pagina: location.pathname };
      campos.forEach(function (c) { if (q.get(c)) d[c] = q.get(c).slice(0, 300); });
      if (!veio && /\/bio(\/|$)/.test(location.pathname)) d.utm_source = "instagram";
      try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {}
    }
    // No body, fase de captura: roda depois do código do site que remonta o link no document.
    document.body.addEventListener("click", function (ev) {
      try {
        var l = ev.target.closest && ev.target.closest('a[href*="wa.me/"],a[href*="api.whatsapp.com"]');
        if (!l) return;
        var u = new URL(l.href), t = u.searchParams.get("text") || "Ol\u00e1! Vim pelo site e quero agendar uma consulta.";
        if (t.indexOf("OA-") < 0) l.href = u.origin + u.pathname + "?text=" + encodeURIComponent(t + " (ref. " + d.codigo + ")");
        fetch(URL_CLIQUE, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify(d) }).catch(function () {});
      } catch (e) {}
    }, true);
  } catch (e) {}
})();
