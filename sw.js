const CACHE_NAME = 'QP2P9-v5.4-Quail';

const CORE_URLS = [
    '/',
    '/index.html',
    './SandBox3D/index',
    './RiftRunners2D/index',
    './RiftRunners2D/RiftRunners2D',
    './SandBox3D/SandBox3D_PC',
    './SandBox3D/SandBox3D_Mobile',
    // './JPS/index',
    // './JPS/JiggleSim',
    './Other/index',
    './Other/ismycompteureron',
    './Other/devcheck',
    './Other/notmoving',
    './Other/gifview',
    './Other/mathlol',
    './Other/coinsort',
    './Other/websend',
    './Tools/index',
    './Tools/lapscan',
    './Tools/pixelpeek',
    './Tools/gyro3d',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Other/js/ismycompteureron.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Other/js/devcheck.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Other/js/notmoving.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Other/js/gifview.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Other/js/mathlol.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Other/js/coinsort.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Other/js/websend.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Tools/js/lapscan.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Tools/js/pixelpeek.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/Tools/js/gyro3d.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/monsieurshaman.png',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/shinobiakira.png',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/haku.png',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/logo.png',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/logo2.png',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/logo192.png',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/logo512.png',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-links.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism.css',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-themesync.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-404.css',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-404.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-launcher-sb3d.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-launcher-rr2d.js',
    // 'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-launcher-jps.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-launcher-sb3d.css',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-launcher-rr2d.css',
    // 'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/project-assets/prism-launcher-jps.css',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/sb3d-mb.css',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/sb3d-pc.css',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/sb3d-enginecheck.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/sb3d-mb-babylonscene.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/sb3d-pc-babylonscene.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/sb3d-mb-ui.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/sb3d-pc-ui.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/RiftRunners2D/asset/rr2d-check.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/RiftRunners2D/asset/rr2d-ui.css',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/RiftRunners2D/asset/rr2d-ui.js',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/RiftRunners2D/asset/rr2d-phaserscene.js',
    'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Space+Grotesk:wght@300;400;500;600;700&display=swap',
    'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@400;500;700&display=swap',
    'https://fonts.googleapis.com/icon?family=Material+Icons+Round',
];

const GAME_URLS = [
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/blind.mp4',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/explode.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/neutral/neu1.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/neutral/neu2.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/neutral/neu3.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/evening/eve1.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/evening/eve2.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/evening/eve3.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/midnight/mid1.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/midnight/mid2.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/midnight/mid3.mp3',
    'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main/SandBox3D/asset/midnight/mid4.mp3',
    'https://cdnjs.cloudflare.com/ajax/libs/phaser/3.60.0/phaser.min.js',
    'https://cdn.jsdelivr.net/npm/babylonjs@9.37.2/babylon.js',
    'https://cdnjs.cloudflare.com/ajax/libs/cannon.js/0.6.2/cannon.min.js',
    'https://cdn.jsdelivr.net/npm/babylonjs-loaders@9.37.2/babylonjs.loaders.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
    'https://assets.babylonjs.com/textures/flare.png',
];

self.addEventListener('install', e => {
    const params = new URLSearchParams(self.location.search);
    const isStandalone = params.get('standalone') === 'true';
    const updateStamp = Number(params.get('update')) || 0;
    const forceInstall = params.get('forceInstall') === 'true' && Date.now() - updateStamp < 120000;
    const includeGames = params.get('includeGames') === 'true';

    if (!isStandalone && !forceInstall) {
        self.skipWaiting();
        return;
    }

    const urlsToCache = includeGames ? [...CORE_URLS, ...GAME_URLS] : CORE_URLS;

    e.waitUntil((async () => {
        const existingCaches = await caches.keys();
        const isSilentUpdate = !forceInstall && existingCaches.some(k => k !== CACHE_NAME);
        if (isSilentUpdate) return;
        self.skipWaiting();

        const cache = await caches.open(CACHE_NAME);
        const totalAssets = urlsToCache.length;
        const CHECK_TIMEOUT_MS = 8000;
        const DOWNLOAD_TIMEOUT_MS = 45000;

        let checkedAssets = 0;
        let processedAssets = 0;
        let storedAssets = 0;
        let errorCount = 0;

        async function broadcast(msg) {
            const clientsList = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
            for (const client of clientsList) client.postMessage(msg);
        }

        function fetchWithTimeout(url, opts, ms) {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), ms);
            return fetch(url, Object.assign({}, opts, { signal: controller.signal }))
                .finally(() => clearTimeout(timer));
        }

        async function checkAsset(absoluteUrl) {
            try {
                const cached = await cache.match(absoluteUrl);
                if (cached) return { ok: true, cached: true };
            } catch (_) { }

            try {
                const res = await fetchWithTimeout(absoluteUrl, { method: 'HEAD', cache: 'no-store' }, CHECK_TIMEOUT_MS);
                if (res.status === 200 || res.status === 304) return { ok: true, cached: false };
                if (res.status !== 405 && res.status !== 501) return { ok: false, cached: false };
            } catch (_) { }

            try {
                const res = await fetchWithTimeout(absoluteUrl, { cache: 'no-store' }, CHECK_TIMEOUT_MS);
                return { ok: res.status === 200 || res.status === 304, cached: false };
            } catch (_) {
                return { ok: false, cached: false };
            }
        }

        await broadcast({ type: 'CACHE_START', total: totalAssets });

        const entries = await Promise.all(urlsToCache.map(async (url) => {
            const absoluteUrl = new URL(url, self.location.origin).href;
            const result = await checkAsset(absoluteUrl);
            checkedAssets++;
            await broadcast({
                type: 'CACHE_CHECK',
                checked: checkedAssets,
                total: totalAssets,
                url: absoluteUrl,
                ok: result.ok
            });
            return { url, absoluteUrl, ok: result.ok, cached: result.cached };
        }));

        const downloadable = entries.filter(x => x.ok);
        const skipped = entries.filter(x => !x.ok);

        for (const s of skipped) {
            console.warn('[Prism SW] Unreachable asset, skipping:', s.absoluteUrl);
        }

        await broadcast({
            type: 'CACHE_CHECK_DONE',
            total: totalAssets,
            ok: downloadable.length,
            skipped: skipped.length
        });

        if (downloadable.length === 0) {
            await broadcast({ type: 'CACHE_PROGRESS', progress: 100, processed: 0, total: 0, errors: errorCount });
            await broadcast({ type: 'CACHE_STORE', progress: 100, stored: 0, total: 0, errors: errorCount });
            return;
        }

        async function downloadAsset(entry) {
            const { absoluteUrl, cached } = entry;
            let downloadCounted = false;
            let storeCounted = false;

            const bumpDownload = async () => {
                if (downloadCounted) return;
                downloadCounted = true;
                processedAssets++;
                await broadcast({
                    type: 'CACHE_PROGRESS',
                    progress: Math.round((processedAssets / downloadable.length) * 100),
                    processed: processedAssets,
                    total: downloadable.length,
                    errors: errorCount
                });
            };

            const bumpStore = async () => {
                if (storeCounted) return;
                storeCounted = true;
                storedAssets++;
                await broadcast({
                    type: 'CACHE_STORE',
                    progress: Math.round((storedAssets / downloadable.length) * 100),
                    stored: storedAssets,
                    total: downloadable.length,
                    errors: errorCount
                });
            };

            if (cached) {
                await bumpDownload();
                await bumpStore();
                return;
            }

            try {
                const response = await fetchWithTimeout(absoluteUrl, { cache: 'reload' }, DOWNLOAD_TIMEOUT_MS);

                if (response.status !== 200) {
                    console.warn('Skipping non-200 asset:', absoluteUrl, response.status);
                    errorCount++;
                    await broadcast({ type: 'CACHE_ERROR', url: absoluteUrl, errors: errorCount });
                    return;
                }

                if (absoluteUrl.includes('fonts.googleapis.com')) {
                    const cssText = await response.clone().text();
                    const fontUrls = [...cssText.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => m[1]);

                    for (const fontUrl of fontUrls) {
                        try {
                            const fontRes = await fetchWithTimeout(fontUrl, {}, DOWNLOAD_TIMEOUT_MS);
                            if (fontRes.status !== 200) continue;

                            const fontBlob = await fontRes.blob();
                            const fontCacheRes = new Response(fontBlob.slice(0), {
                                status: 200,
                                headers: { 'Content-Type': fontRes.headers.get('content-type') || 'application/octet-stream' }
                            });
                            await cache.put(fontUrl, fontCacheRes);

                            if (isStandalone) {
                                try {
                                    await setIDBData(fontUrl, { blob: fontBlob.slice(0), type: fontCacheRes.headers.get('content-type') });
                                } catch (_) {
                                    await deleteIDBData(fontUrl).catch(() => { });
                                }
                            }
                        } catch (_) { }
                    }
                }

                const blob = await response.blob();
                const contentType = response.headers.get('content-type');

                await bumpDownload();

                const cacheResponse = new Response(blob.slice(0), {
                    status: 200,
                    headers: { 'Content-Type': contentType || 'application/octet-stream' }
                });
                await cache.put(absoluteUrl, cacheResponse);

                if (isStandalone) {
                    try {
                        await setIDBData(absoluteUrl, { blob: blob.slice(0), type: contentType });
                    } catch (_) {
                        await deleteIDBData(absoluteUrl).catch(() => { });
                    }
                }
            } catch (err) {
                console.error('Precaching error for:', absoluteUrl, err);
                errorCount++;
                await broadcast({ type: 'CACHE_ERROR', url: absoluteUrl, errors: errorCount });
                await deleteIDBData(absoluteUrl).catch(() => { });
            } finally {
                await bumpDownload();
                await bumpStore();
            }
        }

        await Promise.all(downloadable.map(downloadAsset));
    })());
});

self.addEventListener('activate', e => {
    e.waitUntil((async () => {
        const keys = await caches.keys();
        const current = await caches.open(CACHE_NAME);
        const populated = (await current.keys()).length > 0;
        if (populated) {
            await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
        }
        await self.clients.claim();
    })());
});

function getDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('PrismDB', 1);
        request.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains('dynamic-cache')) {
                db.createObjectStore('dynamic-cache');
            }
        };
        request.onsuccess = (e) => {
            const db = e.target.result;
            db.onversionchange = () => {
                db.close();
            };
            resolve(db);
        };
        request.onerror = (e) => reject(e.target.error);
    });
}

function getIDBData(key) {
    return getDB().then(db => {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('dynamic-cache', 'readonly');
            const store = transaction.objectStore('dynamic-cache');
            const request = store.get(key);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    });
}

function setIDBData(key, value) {
    return getDB().then(db => {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('dynamic-cache', 'readwrite');
            const store = transaction.objectStore('dynamic-cache');
            const request = store.put(value, key);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    });
}

function deleteIDBData(key) {
    return getDB().then(db => {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('dynamic-cache', 'readwrite');
            const store = transaction.objectStore('dynamic-cache');
            const request = store.delete(key);
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    });
}

const NETWORK_ONLY = /\/(sw\.js|changelog\.json|manifest\.json)(\?|#|$)/;
const MIRROR_ORIGIN = 'https://cdn.jsdelivr.net/gh/monsieurshaman/project-prism@main';

function buildResponse(blob, type, rangeHeader) {
    const contentType = type || 'application/octet-stream';
    const size = blob.size;
    const match = rangeHeader && /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (!match || (match[1] === '' && match[2] === '')) {
        return new Response(blob, { status: 200, headers: { 'Content-Type': contentType, 'Accept-Ranges': 'bytes' } });
    }
    let start;
    let end;
    if (match[1] === '') {
        start = Math.max(0, size - Number(match[2]));
        end = size - 1;
    } else {
        start = Number(match[1]);
        end = match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
    }
    if (start >= size || end < start) {
        return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }
    return new Response(blob.slice(start, end + 1), {
        status: 206,
        headers: {
            'Content-Type': contentType,
            'Content-Range': `bytes ${start}-${end}/${size}`,
            'Content-Length': String(end - start + 1),
            'Accept-Ranges': 'bytes'
        }
    });
}

async function matchCache(request, isNav) {
    const opts = { ignoreVary: true };
    let hit = await caches.match(request, opts);
    if (hit) return hit;

    const url = new URL(request.url);

    if (isNav) {
        hit = await caches.match(request, { ignoreVary: true, ignoreSearch: true });
        if (hit) return hit;
        const base = url.origin + url.pathname;
        const candidates = base.endsWith('/') ? [base + 'index', base + 'index.html'] : [base + '.html', base + '/index'];
        for (const candidate of candidates) {
            hit = await caches.match(candidate, opts);
            if (hit) return hit;
        }
    }

    if (url.origin === self.location.origin) {
        hit = await caches.match(MIRROR_ORIGIN + url.pathname, opts);
    }
    return hit || null;
}

async function matchIDB(request) {
    const url = new URL(request.url);
    const keys = [request.url];
    if (url.origin === self.location.origin) keys.push(MIRROR_ORIGIN + url.pathname);
    for (const key of keys) {
        try {
            const data = await getIDBData(key);
            if (data) return { key, data };
        } catch (_) { }
    }
    return null;
}

async function healCache(key, data) {
    try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(key, new Response(data.blob.slice(0), {
            status: 200,
            headers: { 'Content-Type': data.type || 'application/octet-stream' }
        }));
    } catch (_) { }
}

async function handleFetch(e) {
    const req = e.request;
    const range = req.headers.get('range');
    const isNav = req.mode === 'navigate';

    try {
        const hit = await matchCache(req, isNav);
        if (hit) {
            if (!range) return hit;
            return buildResponse(await hit.blob(), hit.headers.get('content-type'), range);
        }
    } catch (_) { }

    try {
        const found = await matchIDB(req);
        if (found) {
            const { key, data } = found;
            if (!data.blob) {
                return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
            }
            try { e.waitUntil(healCache(key, data)); } catch (_) { }
            return buildResponse(data.blob, data.type, range);
        }
    } catch (_) { }

    try {
        return await fetch(req);
    } catch (err) {
        if (isNav) {
            const shell = (await caches.match('/index.html', { ignoreVary: true })) || (await caches.match('/', { ignoreVary: true }));
            if (shell) return shell;
        }
        if (req.url.includes('/api/settings') || req.url.includes('/userdata/')) {
            return new Response(JSON.stringify({ error: 'Offline' }), {
                status: 503,
                headers: { 'Content-Type': 'application/json' }
            });
        }
        return new Response('', { status: 503, statusText: 'Offline' });
    }
}

self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET' || !req.url.startsWith('http')) return;

    const isStandalone = new URLSearchParams(self.location.search).get('standalone') === 'true';
    if (isStandalone && req.url.includes('giphy.com')) return;
    if (NETWORK_ONLY.test(req.url)) return;

    e.respondWith(handleFetch(e));
});