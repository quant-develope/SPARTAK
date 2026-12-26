// Worker "spartak": since 2026-12-26 this site is merged into the main site spartakos-pisina.com.
// The owner chose one strong site instead of several similar ones (Google treats a group of near-identical
// sites with the same phone and address as a doorway network). Every request gets a permanent 301
// to the closest page of the main site, so links and Google signals move there.
// The old pages stay in site/ and in git history; to undo, restore worker.js from git.

const MAIN = "https://spartakos-pisina.com";

// old path on this site -> page of spartakos-pisina.com
const TARGET = {
  "/": "/pisines-prokat-nisia/",
  "/anakainisi-pisinas/": "/anakainisi-pisinas-prokat/",
  "/apolymansi-nerou/": "/alati-i-chlorio/",
  "/aporrito/": "/privacy-policy/",
  "/diastaseis-pisinas/": "/megethi-pisinas-prokat/",
  "/egkrisi-mikris-klimakas/": "/egkrisi-mikris-klimakas-pisina/",
  "/en/": "/en/pisines-prokat-nisia/",
  "/en/contact/": "/en/contacts/",
  "/en/faq/": "/en/syxnes-erotiseis/",
  "/en/overflow-pool/": "/en/pisines-me-kanali-ypercheilisis/",
  "/en/pool-liner/": "/en/ependysi-pisinas/",
  "/en/pool-permit/": "/en/egkrisi-mikris-klimakas-pisina/",
  "/en/pool-sizes/": "/en/megethi-pisinas-prokat/",
  "/en/pools-on-islands/": "/en/pisines-prokat-nisia/",
  "/en/prefab-pools/": "/en/pisines-prokat/",
  "/en/privacy/": "/en/privacy-policy/",
  "/en/projects/": "/en/ta-erga-mas/",
  "/en/skimmer-pool/": "/en/pisina-me-skimmer/",
  "/epikoinonia/": "/contacts/",
  "/erga/": "/ta-erga-mas/",
  "/erotiseis/": "/syxnes-erotiseis/",
  "/liner-pisinas/": "/ependysi-pisinas/",
  "/michanostasio-pisinas/": "/michanostasio-pisinas/",
  "/mikri-pisina/": "/mikri-pisina-avli/",
  "/odigos/": "/odigos-pisinas/",
  "/odigos/chroma-nerou/": "/chromata-liner-pisinas/",
  "/odigos/nero-gia-pisina-se-nisi/": "/gemisma-pisinas/",
  "/odigos/pisina-kai-meltemi/": "/pisines-prokat-nisia/",
  "/odigos/proti-sezon/": "/anoigma-pisinas-anoixi/",
  "/odigos/thesi-pisinas/": "/thesi-pisinas-ston-kipo/",
  "/odigos/xeimonas/": "/kleisimo-pisinas-xeimona/",
  "/perioxes/": "/pisines-prokat-ellada/",
  "/perioxes/anatoliki-attiki/": "/pisines-prokat-attiki/",
  "/perioxes/dodekanisa-kriti/": "/pisina-prokat-kriti/",
  "/perioxes/ionio/": "/pisina-prokat-kerkyra/",
  "/perioxes/kyklades/": "/pisines-prokat-nisia/",
  "/perioxes/mesogeia/": "/pisina-prokat-pallini-gerakas/",
  "/perioxes/nisia-saronikou/": "/pisina-prokat-aigina/",
  "/perioxes/notia-proastia/": "/pisines-prokat-attiki/",
  "/perioxes/peloponnisos-sterea/": "/pisines-prokat-ellada/",
  "/perioxes/saronikos-akti/": "/pisina-prokat-lagonisi-saronida/",
  "/perioxes/thessalia-makedonia/": "/pisina-prokat-thessaloniki/",
  "/perioxes/voreia-proastia/": "/pisina-prokat-kifisia/",
  "/perioxes/voreio-aigaio/": "/pisina-prokat-limnos/",
  "/pisina-gia-katalymata/": "/pisina-gia-vila/",
  "/pisina-prokat/": "/pisines-prokat/",
  "/pisina-se-nisi/": "/pisines-prokat-nisia/",
  "/pisina-skimmer/": "/pisina-me-skimmer/",
  "/pisina-yperxeilisis/": "/pisines-me-kanali-ypercheilisis/",
  "/pos-kataskevazoume/": "/kataskevi-pisinas-prokat-vimata/",
  "/syntirisi-pisinas/": "/syntirisi-pisinas/",
  "/thermansi-pisinas/": "/thermansi-pisinas/",
  "/yperypsomeni-pisina/": "/yperypsomeni-pisina-prokat/"
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    let path = url.pathname;
    if (!path.endsWith("/") && !/\.[a-z0-9]+$/i.test(path)) path += "/";
    const target = TARGET[path] || (path === "/robots.txt" ? path : /^\/sitemap.*\.xml$/.test(path) ? "/sitemap.xml"
      : path === "/en" || path.startsWith("/en/") ? "/en/" : "/");
    return new Response(null, { status: 301, headers: { Location: MAIN + target, "Cache-Control": "public, max-age=86400" } });
  },
};
