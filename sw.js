const CACHE = "restaurant-demo-v2.0.1";
const FILES = ["./", "./index.html", "./style.css?v=2.0.1", "./app.js?v=2.0.1", "./data.js?v=2.0.1", "./lab.js?v=2.0.1", "./lab-data.js?v=2.0.1", "./manifest.webmanifest", "./assets/avocado.webp", "./assets/bag.webp", "./assets/charity.webp", "./assets/coffee.webp", "./assets/coke-campaign.webp", "./assets/coupon-coffee.webp", "./assets/coupon-coke.webp", "./assets/coupon-fries.webp", "./assets/coupon-hash.webp", "./assets/coupon-tea.webp", "./assets/coupon-welcome.webp", "./assets/cups.webp", "./assets/draw.webp", "./assets/happy.webp", "./assets/hero.webp", "./assets/icon-192.png", "./assets/icon-512.png", "./assets/icon.svg", "./assets/kids.webp", "./assets/payment.webp", "./assets/pie.webp", "./assets/r-americano.webp", "./assets/r-apple.webp", "./assets/r-bigmac.webp", "./assets/r-cheese.webp", "./assets/r-chicken.webp", "./assets/r-coke.webp", "./assets/r-double.webp", "./assets/r-fries.webp", "./assets/r-green.webp", "./assets/r-ice.webp", "./assets/r-largefries.webp", "./assets/r-latte.webp", "./assets/r-leg.webp", "./assets/r-mcchicken.webp", "./assets/r-milktea.webp", "./assets/r-nuggets.webp", "./assets/r-nuggets10.webp", "./assets/r-oreo.webp", "./assets/r-spicy.webp", "./assets/r-sprite.webp", "./assets/r-tea.webp", "./assets/r-zero.webp", "./assets/survey.webp", "./assets/sweet.webp", "./assets/vip.webp", "./assets/welcome.webp"];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(url => new Request(new URL(url, self.registration.scope), {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('restaurant-demo-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request, {cache:'no-store'});
      if (response.ok) await cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch (error) {
      return (await cache.match(request)) || (request.mode === 'navigate' && await cache.match('./index.html')) || Response.error();
    }
  })());
});
