const BARCODE_SVG_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0;"><rect x="2" y="4" width="2" height="16"/><rect x="5" y="4" width="1" height="16"/><rect x="7.5" y="4" width="2.5" height="16"/><rect x="11.5" y="4" width="1" height="16"/><rect x="14" y="4" width="2" height="16"/><rect x="17.5" y="4" width="1.5" height="16"/><rect x="20.5" y="4" width="1.5" height="16"/></svg>';
        const QR_SVG_ICON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="flex-shrink:0;"><path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm10-2h2v2h-2v-2zm4 0h2v2h-2v-2zm-4 4h2v2h-2v-2zm4 0h2v2h-2v-2zm-2 2h2v2h-2v-2zm2 2h2v2h-2v-2zm-6 0h2v2h-2v-2zm2-4h2v2h-2v-2z"/></svg>';
        const CAMERA_SVG_ICON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';
        const CALENDAR_SVG_ICON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
        const PENCIL_SVG_ICON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';
        const SEARCH_SVG_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
        const TRASH_SVG_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
        const BELL_SVG_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';
        const ADDED_TRAY_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-2px; flex-shrink:0;"><circle cx="12" cy="12" r="10.5" fill="#22c55e" stroke="#ffffff" stroke-width="1.5"/><path d="M12 7v10M7 12h10" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/></svg>';
        const REMOVED_TRAY_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-2px; flex-shrink:0;"><circle cx="12" cy="12" r="10.5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/><path d="M7 12h10" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/></svg>';
        const BACK_ARROW_SVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>';
        const CHECK_SVG_ICON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;"><polyline points="20 6 9 17 4 12"/></svg>';

        function setBuyDbStatusText(text) {
            const btn = document.getElementById('buy-db-status');
            if (btn) {
                btn.innerHTML = `${SEARCH_SVG_ICON}<span>${escapeHtml(text)}</span>`;
            }
        }

        function initUiIcons() {
            const setHtml = (id, html) => {
                const el = document.getElementById(id);
                if (el) el.innerHTML = html;
            };
            setHtml('alerts-bell-icon', BELL_SVG_ICON);
            setHtml('alerts-modal-heading', BELL_SVG_ICON + '<span>Zostava na spotrebu</span>');
            setHtml('btn-scan-ean-cam', CAMERA_SVG_ICON);
            setHtml('btn-scan-name-cam', CAMERA_SVG_ICON);
            setHtml('buy-lbl-code-icons', BARCODE_SVG_ICON + '<span style="font-weight:800; opacity:0.9;">/</span>' + QR_SVG_ICON + CAMERA_SVG_ICON + PENCIL_SVG_ICON);
            setHtml('buy-lbl-name-icons', CAMERA_SVG_ICON + PENCIL_SVG_ICON);
            setHtml('buy-lbl-exp-icons', CAMERA_SVG_ICON + PENCIL_SVG_ICON);
            setHtml('edit-lbl-name-icons', CAMERA_SVG_ICON + PENCIL_SVG_ICON);
            setHtml('edit-lbl-exp-icons', CAMERA_SVG_ICON + PENCIL_SVG_ICON);
            setHtml('sources-modal-title', SEARCH_SVG_ICON + '<span>Zdroje názvu produktu</span>');
            setBuyDbStatusText('Zdroje');

            document.querySelectorAll('input[type="date"]').forEach(inp => {
                let wrap = inp.closest('.date-placeholder-wrap, .date-box');
                if (!wrap) {
                    wrap = document.createElement('div');
                    wrap.className = 'date-box';
                    inp.parentNode.insertBefore(wrap, inp);
                    wrap.appendChild(inp);
                }
                let iconSpan = wrap.querySelector('.date-field-icon');
                if (!iconSpan) {
                    iconSpan = document.createElement('span');
                    iconSpan.className = 'date-field-icon';
                    wrap.appendChild(iconSpan);
                }
                iconSpan.innerHTML = CALENDAR_SVG_ICON;
            });
        }

        function initDynamicPwaManifest() {
            try {
                const makePngIcon = (size) => {
                    const c = document.createElement('canvas');
                    c.width = size;
                    c.height = size;
                    const ctx = c.getContext('2d');
                    ctx.fillStyle = '#121214';
                    ctx.fillRect(0, 0, size, size);
                    ctx.font = `${Math.round(size * 0.62)}px sans-serif`;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText('🧊', size / 2, size * 0.54);
                    return c.toDataURL('image/png');
                };
                const pageUrl = window.location.href.split('#')[0];
                const manifestObj = {
                    id: pageUrl,
                    name: 'Zásobáreň',
                    short_name: 'Zásobáreň',
                    start_url: pageUrl,
                    scope: pageUrl.substring(0, pageUrl.lastIndexOf('/') + 1),
                    display: 'standalone',
                    orientation: 'portrait',
                    background_color: '#121214',
                    theme_color: '#121214',
                    icons: [
                        { src: makePngIcon(192), sizes: '192x192', type: 'image/png', purpose: 'any' },
                        { src: makePngIcon(512), sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
                    ]
                };
                const blob = new Blob([JSON.stringify(manifestObj)], { type: 'application/manifest+json' });
                const linkEl = document.getElementById('pwa-manifest');
                if (linkEl) linkEl.href = URL.createObjectURL(blob);
            } catch (e) {}
        }
        initDynamicPwaManifest();

        const AI_STARTER_PROMPT = `====================================================================
ZÁSOBÁREŇ v125 – ŠTARTOVACÍ PROMPT PRE BUDÚCU AI KONVERZÁCIU
====================================================================

PRACOVNÝ POSTUP PRI ĎALŠOM VÝVOJI:
1. Poradiť sa o nápadoch a vplyvoch: pred každým návrhom najprv pomenovať všetky miesta v kóde, ktoré zmena ovplyvní, upozorniť na prípadné vedľajšie účinky alebo riziká a opýtať sa iba na skutočné nejasnosti.
2. Pripraviť presný technický prompt pre Google AI Studio: spísať jednoznačné zadanie úprav nad aktuálnym kódom (uviesť konkrétne CSS selektory, ID elementov, názvy JS funkcií a zákaz markdown značiek na výstupe).
3. Skontrolovať kód pred GitHubom: overiť kompletnosť HTML/CSS/JS od <!DOCTYPE html> po </html>, absenciu chýb a zachovanie všetkých existujúcich funkcií pred nasadením na GitHub Pages.

ARCHITEKTÚRA, MANTINELY A HISTÓRIA OBMEDZENÍ (CHRÁNIŤ PRED ZMENOU):
1. Responzivita a iOS Safari (Dynamic Type): Vždy zachovať html { font-size: 16px; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }. V CSS mriežkach (.modes-bar, .mgmt-grid, .buy-purchase-row, .buy-open-row) používať minmax(0, ...) namiesto samotného fr, používať clamp() na písmo v hornej lište a chrániť modálne okná proti horizontálnemu pretečeniu.
2. Kamera a skenovanie na iOS / iPad: Zachovať jeden zdieľaný kamerový blok (#shared-camera-block) dynamicky presúvaný medzi #scanner-camera-slot a #camera-overlay-slot cez attachCameraBlockTo(), WASM polyfill barcode-detector pre iPad/Safari, duálny dekodér (turbo interval + Html5Qrcode) a zrkadlenie prednej kamery.
3. Potlačenie správcu hesiel v prehliadačoch: Pri vstupoch pre kódy a PINy zachovať neštandardné atribúty (name="non-password-barcode-field", autocomplete="off", data-lpignore="true", data-form-type="other", class="pin-masked-input"), aby prehliadač neponúkal ukladanie hesiel.
4. Dátový model a spätná kompatibilita: Nikdy nemeniť štruktúru kľúčov poradí (batch_{itemNumber}_{ean}), zachovať spätnú kompatibilu pre staršie položky bez initialQty alebo afterOpenDays a udržiavať oddelené localStorage zásobárne (fridge_inventory_{roomId}, fridge_shopping_{roomId}, fridge_catalog_{roomId}).
5. Bezpečnosť Cloud QR: Zdieľanie nastavení Cloudu cez QR kód musí ostať chránené 4-miestnym PINom (AES-GCM + PBKDF2, formát FC1:...).
6. iPhone Safe Area a zaoblené rohy: Vždy zachovať viewport-fit=cover v <meta name="viewport"> a env(safe-area-inset-*) spolu s border-radius: 18px na body, aby sa rám aplikácie neodrezával na moderných iPhonoch.

NOVINKY VO VERZII v125:
- Oprava vyhľadávania položiek s poradovým číslom („Položka #53“ vs „položka 53“) a diakritikou (vrátane českého ř) v normalizeForVoiceSearch().
- Vylepšenie hlasového asistenta (executeVoiceCommand) pre SK/CZ/EN názvy, poradové čísla (matchedNumbers), priamy odpočet kusov pri CONSUME_ITEM a priame pridanie položiek bez kódu/spotreby do zásob (STOCK_ADD).

NOVINKY VO VERZII v124:
- Hlasový asistent s mikrofónom (#btn-voice-assistant, #voice-modal) napojený na Web Speech API (sk-SK) a Gemini AI (gemini-3.5-flash-lite) pre hlasové pridávanie do nákupného zoznamu, otváranie položiek, likvidáciu a vyhľadávanie.

NOVINKY VO VERZII v123:
- Oprava zdvojeného „Výsledky pre“ v manualNoEan(), vertikálne natiahnutie červeného okna #batch-select-modal a väčšie odsadenie oddeľovacej čiary v #batch-open-modal.
- Vyhľadávanie naprieč všetkými zásobárňami naraz cez tlačidlo 🌐 Všade (#btn-search-everywhere) a modálne okno #global-search-modal.

KOMPLETNÝ ZOZNAM FUNKCIÍ VERZIE v125:
1. Hlavné režimy (horná lišta .modes-bar):
   - − SPOTREBA: červené tlačidlo s tmavočerveným kruhom, otvorenie #scanner-modal na odoberanie produktov s výberom poradia zoradeného podľa priority spotreby, označením balenia (.batch-btn.selected) a spodnou lištou Zrušiť / Otvoriť (samostatné okno #batch-open-modal so stepperom Zlikvidovať ks) / Zlikvidovať (celé balenie), deliacou čiarou .or-divider, AI kamerkami s SVG ikonami pri poliach KÓD a NÁZOV, samostatným poľom pre poradie # a červeným spodným tlačidlom Pokračovať.
   - + NÁKUP: zelené tlačidlo s tmavozeleným kruhom, otvorenie #buy-modal + vyskakovací kamerový modál (#camera-overlay-modal, z-index 110).
   - • SPRÁVA: tyrkysové tlačidlo s tmavotyrkysovým krúžkom a presne vycentrovanou bielou bodkou 8x8px (.mode-circle.mgmt::after).
2. Horný informačný riadok zásob (.inv-top-row):
   - 1-riadkové zobrazenie aj na úzkom mobile (.inv-title-wrap { flex-wrap: nowrap; white-space: nowrap; }), tlačidlo hlasového asistenta (#btn-voice-assistant), kompaktné tlačidlá košíka (#btn-shopping) a zvončeka (#btn-alerts).
3. Nákupný zoznam (#shopping-modal, oddelený pre každú zásobáreň):
   - Dvojriadkové pridanie NÁZOV + EAN (s automatickým dohľadaním názvu podľa EAN na pozadí), stepper kusov .shop-qty-stepper, tlačidlá "+✓" a "✓", automatický návrat do #shopping-modal po zapísaní položky cez "+✓", automatické pridanie pri minutí posledného kusu (0 ks) + toast s tlačidlom "Späť", rýchle tlačidlo +🛒 pri 0 ks v hlavnom zozname.
4. NÁKUP (#buy-modal) & UPRAVIŤ POLOŽKU (#edit-modal):
   - Stepper − / + pri "Počet ks" aj pri "Dni po otvorení" v #buy-modal aj v #edit-modal, zjednotené <input type="date"> polia v .date-box / .date-placeholder-wrap s viditeľnou SVG ikonou kalendára (.date-field-icon).
   - Zdieľaná vyskakovacia kamera #camera-overlay-modal pre KÓD, NÁZOV (Gemini AI Vision + SVG kamera v hlavičke), SPOTREBU (Gemini AI Vision + SVG kamera v hlavičke) aj Cloud QR s deliacou čiarou .or-divider a možnosťou ťuknúť priamo na náhľad kamery (.camera-wrapper) s efektom spúšte.
   - Online databázy názvov (OpenFoodFacts, OpenBeautyFacts, OpenProductsFacts, OpenFDA) + lokálny katalóg.
   - Sledovanie pôvodne kúpeného počtu kusov (initialQty), zobrazenie bilancie Kúpené / Spotrebované v #edit-modal a presun kusov do inej zásobárne (#move-batch-modal).
5. SPRÁVA (#management-modal), zvuky (#sound-modal) a šifrovaný Cloud QR:
   - 4 sekcie: ⚙️ NASTAVENIA (☁️ Cloud a 📱 Zdieľať QR, 🏠 Zásobárne a 🔊 Zvuky, 🏷️ Aplikácia verzia v125), 📊 REPORTY (📋 Stav zásob, 🔔 Na spotrebu, 🛒 Nákupný zoznam, 🏠 Všetky zásobárne), 🗄️ ZÁLOHY (kompaktné riadky 💾 Záloha dát / 📂 Obnoviť dáta), 🧹 ČISTENIE ÚDAJOV.
   - Zdieľanie Cloud QR kódu chránené 4-miestnym PINom (AES-GCM PBKDF2, formát FC1:...) + kopírovanie šifrovaného kódu.
6. Skener kódov, trvanlivosť, upozornenia, globálne vyhľadávanie, hlasový asistent a viac zásobární:
   - Čítanie EAN-13, EAN-8, UPC-A, UPC-E, 2D GS1 DataMatrix a QR_CODE (vrátane WASM BarcodeDetector polyfill pre iPad/iOS), Zostava na spotrebu, vyhľadávanie naprieč všetkými zásobárňami (#global-search-modal), hlasový asistent (#voice-modal), prepínač zásobární (viditeľné zásobárne v hlavnom menu, správa zobrazenia/skrytia a premenovania v okne Zobraziť zásobárne) a Firebase Realtime Database synchronizácia.
====================================================================`;

        let currentMode = 'OUT';
        let statusClearTimer = null;
        let toastTimer = null;
        let hideEmptyItems = localStorage.getItem('fridge_hide_empty') === 'true';

        let appSoundVolume = (() => {
            const raw = localStorage.getItem('fridge_sound_volume');
            if (raw === null) return 1.0;
            const parsed = Number(raw);
            if (Math.abs(parsed - 0.65) < 0.01) {
                localStorage.setItem('fridge_sound_volume', '0.7');
                return 0.7;
            }
            return Number.isFinite(parsed) && parsed >= 0 && parsed <= 1 ? parsed : 1.0;
        })();

        let lastScannedCode = null;
        let lastScannedEan = null;
        let lastScanTime = 0;
        let highlightedCode = null;
        let highlightTimer = null;
        const SAME_CODE_COOLDOWN_MS = 4500;
        const ANY_CODE_COOLDOWN_MS = 1200;

        let cameras = [];
        let currentCameraIndex = 0;
        let isFrontCamera = true;
        let isCameraMirrored = false;
        let html5QrCode = null;
        let isCameraRunning = false;
        let cameraInactivityTimer = null;
        const CAM_INACTIVITY_TIMEOUT_MS = 120000;

        let turboInterval = null;
        let nativeDetector = null;
        let isTurboDetecting = false;

        let editingKey = null;
        let selectedBatchKey = null;
        let activeBatchOpenKey = null;

        let purchaseEan = null;
        let purchaseRawEan = null;
        let purchaseSessionId = 0;
        let purchaseDbRows = [];
        let purchaseNameManuallyEdited = false;
        let buyScanActive = false;
        let buyCameraPurpose = 'CODE';
        let cameraTargetModal = 'BUY';
        let isAiCaptureInProgress = false;
        let activeShoppingItemId = null;
        let pendingEncryptedCloudPayload = null;
        let lastGeneratedCloudEncString = '';

        let voiceRecognition = null;
        let isVoiceListening = false;

        let sharedAudioCtx = null;

        function scrollModalToTop(modalId) {
            window.scrollTo(0, 0);
            const modalEl = document.getElementById(modalId);
            if (!modalEl) return;
            modalEl.scrollTop = 0;
            const contentEl = modalEl.querySelector('.modal-content');
            if (contentEl) contentEl.scrollTop = 0;
            modalEl.querySelectorAll('.batch-list, .alerts-sections-wrap, .shopping-list-wrap, .inv-list').forEach(el => {
                el.scrollTop = 0;
            });
        }

        function syncDatePlaceholder(el) {
            if (!el) return;
            el.classList.toggle('has-value', String(el.value || '').trim() !== '');
        }

        function setDateInputValue(id, val) {
            const el = document.getElementById(id);
            if (!el) return;
            el.value = String(val || '').trim();
            syncDatePlaceholder(el);
        }

        function changeBuyQty(delta) {
            const inp = document.getElementById('buy-qty-input');
            if (!inp) return;
            const current = parseInt(inp.value, 10) || 1;
            inp.value = String(Math.max(1, current + delta));
        }

        function changeBuyAfterOpenDays(delta) {
            const inp = document.getElementById('buy-after-open-input');
            if (!inp) return;
            const raw = String(inp.value || '').trim();

            if (delta > 0) {
                if (raw === '') {
                    inp.value = '0';
                } else {
                    const num = Math.max(0, parseInt(raw, 10) || 0);
                    inp.value = String(num + delta);
                }
            } else if (delta < 0) {
                if (raw === '') {
                    inp.value = '';
                } else {
                    const num = parseInt(raw, 10);
                    if (!Number.isFinite(num) || num <= 0) {
                        inp.value = '';
                    } else {
                        inp.value = String(num - 1);
                    }
                }
            }

            onAfterOpenDaysInput('buy');
        }

        function changeEditQty(delta) {
            const inp = document.getElementById('edit-qty-input');
            if (!inp) return;
            const current = parseInt(inp.value, 10) || 0;
            inp.value = String(Math.max(0, current + delta));
        }

        function changeEditAfterOpenDays(delta) {
            const inp = document.getElementById('edit-after-open-input');
            if (!inp) return;
            const raw = String(inp.value || '').trim();

            if (delta > 0) {
                if (raw === '') {
                    inp.value = '0';
                } else {
                    const num = Math.max(0, parseInt(raw, 10) || 0);
                    inp.value = String(num + delta);
                }
            } else if (delta < 0) {
                if (raw === '') {
                    inp.value = '';
                } else {
                    const num = parseInt(raw, 10);
                    if (!Number.isFinite(num) || num <= 0) {
                        inp.value = '';
                    } else {
                        inp.value = String(num - 1);
                    }
                }
            }

            onAfterOpenDaysInput('edit');
        }

        function showToast(message, durationMs = 3200, undoCallback = null) {
            const toast = document.getElementById('toast-banner');
            if (!toast) return;
            clearTimeout(toastTimer);
            toast.innerHTML = '';

            const msgSpan = document.createElement('span');
            msgSpan.innerText = message;
            toast.appendChild(msgSpan);

            if (typeof undoCallback === 'function') {
                const undoBtn = document.createElement('button');
                undoBtn.type = 'button';
                undoBtn.className = 'toast-undo-btn';
                undoBtn.innerText = 'Späť';
                undoBtn.onclick = () => {
                    clearTimeout(toastTimer);
                    toast.style.display = 'none';
                    undoCallback();
                };
                toast.appendChild(undoBtn);
            }

            toast.style.display = 'flex';
            toastTimer = setTimeout(() => {
                toast.style.display = 'none';
            }, durationMs);
        }

        function blurActiveElement() {
            if (document.activeElement && typeof document.activeElement.blur === 'function') {
                document.activeElement.blur();
            }
        }

        async function copyTextToClipboard(text) {
            let copied = false;
            try {
                if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                    await navigator.clipboard.writeText(text);
                    copied = true;
                }
            } catch (e) {
                copied = false;
            }

            if (!copied) {
                try {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.style.position = 'fixed';
                    ta.style.left = '-9999px';
                    document.body.appendChild(ta);
                    ta.focus();
                    ta.select();
                    copied = document.execCommand('copy');
                    document.body.removeChild(ta);
                } catch (e) {
                    copied = false;
                }
            }
            return copied;
        }

        async function copyAiStarterPrompt() {
            const copied = await copyTextToClipboard(AI_STARTER_PROMPT);
            const msg = copied
                ? '✅ Štartovací prompt v125 skopírovaný do schránky'
                : '⚠️ Nepodarilo sa skopírovať prompt automaticky';

            const feedbackEl = document.getElementById('mgmt-feedback');
            if (feedbackEl) {
                feedbackEl.innerText = msg;
                feedbackEl.style.color = copied ? '#4ade80' : '#f87171';
                feedbackEl.style.display = 'block';
            }
            showToast(msg);
            updateStatus(msg, copied ? 'Vložte ho do novej AI konverzácie' : 'Skúste povoliť prístup ku schránke', true);
        }

        async function copyEncryptedCloudCode() {
            if (!lastGeneratedCloudEncString) return;
            const copied = await copyTextToClipboard(lastGeneratedCloudEncString);
            if (copied) {
                playBeep('IN');
                showToast('✅ Šifrovaný kód skopírovaný (chránený PINom)');
            } else {
                playBeep('ERR');
                showToast('⚠️ Nepodarilo sa skopírovať kód');
            }
        }

        function resetCameraInactivityTimer() {
            clearTimeout(cameraInactivityTimer);
            if (isCameraRunning) {
                cameraInactivityTimer = setTimeout(async () => {
                    if (isCameraRunning) {
                        await stopCamera(true);
                        updateStatus('⏹ Kamera vypnutá (nečinnosť)', 'Šetrí sa batéria mobilu/tabletu');
                    }
                }, CAM_INACTIVITY_TIMEOUT_MS);
            }
        }

        function clearCameraInactivityTimer() {
            clearTimeout(cameraInactivityTimer);
            cameraInactivityTimer = null;
        }

        function unlockAudio() {
            try {
                if (!sharedAudioCtx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    sharedAudioCtx = new AudioCtx();
                }
                if (sharedAudioCtx.state === 'suspended') {
                    sharedAudioCtx.resume();
                }
            } catch (e) {}
        }

        document.addEventListener('touchstart', unlockAudio, { passive: true });
        document.addEventListener('click', unlockAudio, { passive: true });

        let cloudConfig = JSON.parse(localStorage.getItem('fridge_cloud')) || { url: '', room: '', geminiKey: '', secret: '' };
        if (cloudConfig.geminiKey === undefined) cloudConfig.geminiKey = '';
        if (cloudConfig.secret === undefined) cloudConfig.secret = '';
        if (cloudConfig.room) {
            cloudConfig.room = cloudConfig.room.toLowerCase();
            localStorage.setItem('fridge_cloud', JSON.stringify(cloudConfig));
        }

        function getCurrentRoomId() {
            const r = (cloudConfig.room || '').trim().toLowerCase();
            return r || 'default';
        }

        function getCurrentRoomLabel() {
            const roomId = getCurrentRoomId();
            const roomObj = getRoomsList().find(r => r.id === roomId);
            return (roomObj && roomObj.label) ? roomObj.label : roomId;
        }

        function getStorageKeys(roomId = getCurrentRoomId()) {
            return {
                inventory: `fridge_inventory_${roomId}`,
                catalog: `fridge_catalog_${roomId}`,
                shopping: `fridge_shopping_${roomId}`,
                lastUpdate: `fridge_last_update_${roomId}`,
                nextNumber: `fridge_next_num_${roomId}`
            };
        }

        function getRoomsList() {
            try {
                const parsed = JSON.parse(localStorage.getItem('fridge_rooms_list'));
                if (Array.isArray(parsed)) {
                    return parsed.filter(r => r && typeof r.id === 'string' && r.id.trim() !== '');
                }
            } catch (e) {}
            return [];
        }

        function saveRoomsList(list) {
            localStorage.setItem('fridge_rooms_list', JSON.stringify(list));
        }

        function ensureRoomInList(roomId, preferredLabel = '') {
            const id = (roomId || '').trim().toLowerCase() || 'default';
            const list = getRoomsList();
            const existing = list.find(r => r.id === id);
            if (!existing) {
                const defaultLabel = list.length === 0 ? 'Hlavná zásobáreň' : id;
                list.push({
                    id,
                    label: (preferredLabel || '').trim() || defaultLabel,
                    visible: true
                });
                saveRoomsList(list);
            } else if (existing.visible === undefined) {
                existing.visible = true;
                saveRoomsList(list);
            }
            return list;
        }

        function migrateLegacyStorageIfNeeded(roomId) {
            const keys = getStorageKeys(roomId);
            if (localStorage.getItem(keys.inventory) === null && localStorage.getItem('fridge_inventory') !== null) {
                localStorage.setItem(keys.inventory, localStorage.getItem('fridge_inventory'));
            }
            if (localStorage.getItem(keys.catalog) === null && localStorage.getItem('fridge_catalog') !== null) {
                localStorage.setItem(keys.catalog, localStorage.getItem('fridge_catalog'));
            }
            if (localStorage.getItem(keys.lastUpdate) === null && localStorage.getItem('fridge_last_update') !== null) {
                localStorage.setItem(keys.lastUpdate, localStorage.getItem('fridge_last_update'));
            }
        }

        let inventory = {};
        let productCatalog = {};
        let shoppingList = [];
        let lastLocalUpdate = 0;
        let nextItemNumber = 1;

        function getItemEan(key, item) {
            if (item && typeof item.ean === 'string' && item.ean.trim() !== '') {
                return normalizeCode(item.ean);
            }
            return normalizeCode(key);
        }

        function getItemInitialQty(item) {
            if (item && Number.isFinite(Number(item.initialQty)) && Number(item.initialQty) >= 1) {
                return Math.floor(Number(item.initialQty));
            }
            return Math.max(1, Number(item?.qty) || 0);
        }

        function isBatchKey(key) {
            return /^batch_\d+_/.test(String(key || ''));
        }

        function createBatchKey(itemNumber, ean) {
            const safeEan = String(ean || 'NOEAN').replace(/[^a-zA-Z0-9_-]/g, '_');
            let key = `batch_${itemNumber}_${safeEan}_${Date.now()}`;
            let suffix = 1;
            while (inventory[key]) {
                key = `batch_${itemNumber}_${safeEan}_${Date.now()}_${suffix++}`;
            }
            return key;
        }

        function migrateInventoryData(rawInv, rawNextNum) {
            const source = (rawInv && typeof rawInv === 'object') ? rawInv : {};
            const keys = Object.keys(source).sort();
            let maxAssigned = 0;

            keys.forEach(k => {
                const item = source[k];
                if (item && typeof item === 'object') {
                    const num = Number(item.itemNumber);
                    if (Number.isInteger(num) && num > maxAssigned) {
                        maxAssigned = num;
                    }
                }
            });

            let nextNum = Math.max(Number(rawNextNum) || 1, maxAssigned + 1);
            const migratedInv = {};
            let changed = Number(rawNextNum) !== nextNum;

            keys.forEach(k => {
                const item = source[k];
                if (!item || typeof item !== 'object') {
                    changed = true;
                    return;
                }

                const ean = getItemEan(k, item);
                let itemNumber = Number(item.itemNumber);
                if (!Number.isInteger(itemNumber) || itemNumber <= 0) {
                    itemNumber = nextNum++;
                    changed = true;
                }
                if (itemNumber > maxAssigned) {
                    maxAssigned = itemNumber;
                }

                let targetKey = k;
                if (!isBatchKey(k) || !item.ean || Number(item.itemNumber) !== itemNumber) {
                    if (!isBatchKey(k)) {
                        const safeEan = String(ean || 'ITEM').replace(/[^a-zA-Z0-9_-]/g, '_');
                        targetKey = `batch_${itemNumber}_${safeEan}`;
                        let extra = 1;
                        while (migratedInv[targetKey]) {
                            targetKey = `batch_${itemNumber}_${safeEan}_${extra++}`;
                        }
                    }
                    changed = true;
                }

                migratedInv[targetKey] = {
                    ...item,
                    ean,
                    itemNumber
                };
            });

            nextNum = Math.max(nextNum, maxAssigned + 1);

            return {
                inventory: migratedInv,
                nextItemNumber: nextNum,
                migrated: changed
            };
        }

        function allocateNextItemNumber() {
            const assigned = nextItemNumber;
            nextItemNumber = assigned + 1;
            saveNextNumberLocal();
            return assigned;
        }

        function saveCatalogLocal() {
            localStorage.setItem(getStorageKeys().catalog, JSON.stringify(productCatalog));
        }

        function saveInventoryLocal() {
            localStorage.setItem(getStorageKeys().inventory, JSON.stringify(inventory));
        }

        function saveShoppingLocal() {
            localStorage.setItem(getStorageKeys().shopping, JSON.stringify(shoppingList));
        }

        function saveLastUpdateLocal() {
            localStorage.setItem(getStorageKeys().lastUpdate, String(lastLocalUpdate));
        }

        function saveNextNumberLocal() {
            localStorage.setItem(getStorageKeys().nextNumber, String(nextItemNumber));
        }

        function normalizeShoppingList(rawList) {
            if (!Array.isArray(rawList)) return [];
            return rawList
                .filter(it => it && typeof it === 'object' && String(it.name || '').trim() !== '')
                .map(it => ({
                    id: String(it.id || ('shop_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6))),
                    ean: normalizeCode(it.ean || ''),
                    name: String(it.name).trim(),
                    qty: Math.max(1, parseInt(it.qty, 10) || 1),
                    addedAt: Number(it.addedAt) || Date.now()
                }));
        }

        function loadRoomData(roomId = getCurrentRoomId()) {
            const keys = getStorageKeys(roomId);
            let rawInv = {};
            try {
                rawInv = JSON.parse(localStorage.getItem(keys.inventory)) || {};
            } catch (e) {
                rawInv = {};
            }
            try {
                productCatalog = JSON.parse(localStorage.getItem(keys.catalog)) || {};
            } catch (e) {
                productCatalog = {};
            }
            try {
                shoppingList = normalizeShoppingList(JSON.parse(localStorage.getItem(keys.shopping)));
            } catch (e) {
                shoppingList = [];
            }
            lastLocalUpdate = Number(localStorage.getItem(keys.lastUpdate)) || 0;
            const storedNext = Number(localStorage.getItem(keys.nextNumber)) || 1;

            const migratedRes = migrateInventoryData(rawInv, storedNext);
            inventory = migratedRes.inventory;
            nextItemNumber = migratedRes.nextItemNumber;

            if (migratedRes.migrated) {
                saveInventoryLocal();
                saveNextNumberLocal();
            }
        }

        migrateLegacyStorageIfNeeded(getCurrentRoomId());
        ensureRoomInList(getCurrentRoomId());
        loadRoomData(getCurrentRoomId());

        let isPushingToCloud = false;
        let cloudPushQueued = false;
        let cloudPollTimer = null;

        function buildCloudUrl() {
            const room = getCurrentRoomId();
            const base = `${cloudConfig.url}/fridges/${room}.json`;
            if (cloudConfig.secret) {
                return `${base}?auth=${encodeURIComponent(cloudConfig.secret)}`;
            }
            return base;
        }

        function applyIncomingCloudData(data) {
            if (!data || typeof data !== 'object') return false;
            if (data.updatedAt && data.updatedAt > lastLocalUpdate) {
                const migrated = migrateInventoryData(data.inventory || {}, data.nextItemNumber || 1);
                inventory = migrated.inventory;
                nextItemNumber = migrated.nextItemNumber;
                if (data.productCatalog) {
                    productCatalog = { ...productCatalog, ...data.productCatalog };
                }
                if (Array.isArray(data.shoppingList)) {
                    shoppingList = normalizeShoppingList(data.shoppingList);
                }
                if (typeof data.geminiKey === 'string' && data.geminiKey) {
                    cloudConfig.geminiKey = data.geminiKey;
                    localStorage.setItem('fridge_cloud', JSON.stringify(cloudConfig));
                }
                lastLocalUpdate = data.updatedAt;
                saveLastUpdateLocal();
                saveNextNumberLocal();
                syncInventoryToCatalog();
                saveCatalogLocal();
                saveShoppingLocal();
                saveInventoryLocal();
                renderInventory();
                return true;
            }
            if (typeof data.geminiKey === 'string' && data.geminiKey && !cloudConfig.geminiKey) {
                cloudConfig.geminiKey = data.geminiKey;
                localStorage.setItem('fridge_cloud', JSON.stringify(cloudConfig));
            }
            return false;
        }

        function renderFridgeSwitcher() {
            const select = document.getElementById('fridge-switcher');
            if (!select) return;
            const currentId = getCurrentRoomId();
            const rooms = ensureRoomInList(currentId);
            const visibleRooms = rooms.filter(r => r.visible !== false || r.id === currentId);
            select.innerHTML = '';
            visibleRooms.forEach(r => {
                const opt = document.createElement('option');
                opt.value = r.id;
                opt.textContent = r.label || r.id;
                if (r.id === currentId) opt.selected = true;
                select.appendChild(opt);
            });
            select.value = currentId;
        }

        function openRoomsListModal() {
            const body = document.getElementById('rooms-list-body');
            if (!body) return;
            const currentId = getCurrentRoomId();
            const rooms = ensureRoomInList(currentId);
            body.innerHTML = '';

            rooms.forEach(r => {
                const isActive = r.id === currentId;
                const row = document.createElement('div');
                row.className = 'batch-btn' + (isActive ? ' recommended' : '');
                row.style.cursor = 'default';

                const cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.checked = r.visible !== false;
                cb.style.width = '22px';
                cb.style.height = '22px';
                cb.style.cursor = 'pointer';
                cb.style.flexShrink = '0';
                cb.onchange = () => {
                    const visibleCount = rooms.filter(rm => rm.id !== r.id && rm.visible !== false).length;
                    if (!cb.checked && visibleCount === 0) {
                        cb.checked = true;
                        showToast('⚠️ Aspoň jedna zásobáreň musí ostať zobrazená');
                        return;
                    }
                    r.visible = cb.checked;
                    saveRoomsList(rooms);
                    if (!r.visible && r.id === getCurrentRoomId()) {
                        const firstVisible = rooms.find(rm => rm.visible !== false);
                        if (firstVisible) {
                            onFridgeSwitch(firstVisible.id);
                        }
                    }
                    renderFridgeSwitcher();
                    openRoomsListModal();
                };

                const titleWrap = document.createElement('div');
                titleWrap.className = 'batch-btn-info';
                titleWrap.style.cursor = 'pointer';
                titleWrap.onclick = () => {
                    if (r.visible === false) {
                        r.visible = true;
                        saveRoomsList(rooms);
                    }
                    closeRoomsListModal();
                    onFridgeSwitch(r.id);
                };
                titleWrap.innerHTML = `<div class="batch-btn-title">${escapeHtml(r.label || r.id)}</div>`;

                const editBtn = document.createElement('button');
                editBtn.type = 'button';
                editBtn.innerText = '✏️';
                editBtn.title = 'Premenovať zásobáreň';
                editBtn.style.cssText = 'background:#27272a; color:#ffffff; border:1px solid #3f3f46; border-radius:7px; padding:5px 8px; font-size:0.82rem; cursor:pointer; flex-shrink:0;';
                editBtn.onclick = (e) => {
                    e.stopPropagation();
                    const newLabel = prompt('Zadajte nový zobrazovaný názov zásobárne:', r.label || r.id);
                    if (newLabel && newLabel.trim()) {
                        r.label = newLabel.trim();
                        saveRoomsList(rooms);
                        renderFridgeSwitcher();
                        openRoomsListModal();
                        showToast(`✅ Zásobáreň premenovaná na: ${r.label}`);
                    }
                };

                row.appendChild(cb);
                row.appendChild(titleWrap);
                row.appendChild(editBtn);

                if (isActive) {
                    const badge = document.createElement('span');
                    badge.className = 'badge badge-rec';
                    badge.textContent = '✅ AKTÍVNY';
                    row.appendChild(badge);
                }

                body.appendChild(row);
            });
            document.getElementById('rooms-list-modal').style.display = 'flex';
            scrollModalToTop('rooms-list-modal');
        }

        function closeRoomsListModal() {
            document.getElementById('rooms-list-modal').style.display = 'none';
            lastScanTime = Date.now();
        }

        function sanitizeRoomId(rawName) {
            return String(rawName || '')
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/[^a-z0-9_-]+/g, '-')
                .replace(/^-+|-+$/g, '');
        }

        function onFridgeSwitch(selectedId) {
            const currentId = getCurrentRoomId();
            let targetId = selectedId;

            if (selectedId === '__NEW__') {
                const rawInput = prompt('Zadajte názov novej zásobárne (napr. Chladnička, Špajza alebo Chalupa):');
                if (!rawInput || !rawInput.trim()) {
                    renderFridgeSwitcher();
                    return;
                }
                const cleanLabel = rawInput.trim();
                let slug = sanitizeRoomId(cleanLabel);
                if (!slug) {
                    slug = 'chladnicka-' + Date.now();
                }
                targetId = slug;
                ensureRoomInList(targetId, cleanLabel);
            }

            if (targetId === currentId) {
                renderFridgeSwitcher();
                return;
            }

            clearInterval(cloudPollTimer);
            document.getElementById('sync-dot').classList.remove('online');

            cloudConfig.room = targetId;
            localStorage.setItem('fridge_cloud', JSON.stringify(cloudConfig));

            lastScannedCode = null;
            lastScannedEan = null;
            highlightedCode = null;
            activeShoppingItemId = null;
            clearTimeout(highlightTimer);
            const bar = document.getElementById('last-scanned-bar');
            if (bar) bar.style.display = 'none';

            loadRoomData(targetId);
            syncInventoryToCatalog();
            renderFridgeSwitcher();
            renderInventory();
            const switchedRoom = getRoomsList().find(r => r.id === targetId);
            updateStatus(`🧊 ${switchedRoom ? switchedRoom.label : targetId}`, 'Prepnutá zásobáreň', true);
            startCloudSync();
        }

        function clearCurrentCatalog() {
            if (!confirm('Naozaj chcete vymazať katalóg naučených názvov produktov?')) {
                return;
            }
            productCatalog = {};
            saveAndRender(false);
            updateStatus('🗑 Katalóg bol vymazaný', 'Naučené názvy produktov boli odstránené', true);
        }

        function clearEmptyItems() {
            const emptyKeys = Object.keys(inventory).filter(k => (Number(inventory[k]?.qty) || 0) <= 0);
            if (emptyKeys.length === 0) {
                updateStatus('ℹ️ Žiadne nulové položky na vymazanie', 'V zozname nie sú žiadne minuté položky', true);
                return;
            }
            if (!confirm(`Naozaj chcete vymazať všetky minuté položky (počet: ${emptyKeys.length})?\nNaučené názvy produktov ostanú v katalógu.`)) {
                return;
            }
            syncInventoryToCatalog();
            emptyKeys.forEach(k => {
                delete inventory[k];
            });
            saveAndRender();
            updateStatus(`🧹 Vymazané minuté položky (${emptyKeys.length})`, 'Aktívne položky aj katalóg ostali zachované', true);
        }

        function escapeHtml(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function parseAfterOpenDays(rawVal) {
            const str = String(rawVal ?? '').trim();
            if (str === '') return null;
            const num = Number(str);
            if (!Number.isFinite(num) || num < 0) return null;
            return Math.floor(num);
        }

        function formatLocalDate(dateObj) {
            const y = dateObj.getFullYear();
            const m = String(dateObj.getMonth() + 1).padStart(2, '0');
            const d = String(dateObj.getDate()).padStart(2, '0');
            return `${y}-${m}-${d}`;
        }

        function formatDdMmRr(dateObj) {
            const dd = String(dateObj.getDate()).padStart(2, '0');
            const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
            const rr = String(dateObj.getFullYear()).slice(-2);
            return `${dd}.${mm}.${rr}`;
        }

        function formatDdMmRrrr(dateObj) {
            const dd = String(dateObj.getDate()).padStart(2, '0');
            const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
            const rrrr = String(dateObj.getFullYear());
            return `${dd}.${mm}.${rrrr}`;
        }

        function formatShortDateSk(dateStrOrMs) {
            if (dateStrOrMs === undefined || dateStrOrMs === null || dateStrOrMs === '') return '';
            if (typeof dateStrOrMs === 'number') {
                const dt = new Date(dateStrOrMs);
                return isNaN(dt.getTime()) ? '' : formatDdMmRr(dt);
            }
            const str = String(dateStrOrMs).trim();
            const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
            if (m) {
                return `${m[3]}.${m[2]}.${m[1].slice(-2)}`;
            }
            const dt = new Date(str);
            return isNaN(dt.getTime()) ? str : formatDdMmRr(dt);
        }

        function formatFullDateSk(dateStrOrMs) {
            if (dateStrOrMs === undefined || dateStrOrMs === null || dateStrOrMs === '') return '';
            if (typeof dateStrOrMs === 'number') {
                const dt = new Date(dateStrOrMs);
                return isNaN(dt.getTime()) ? '' : formatDdMmRrrr(dt);
            }
            const str = String(dateStrOrMs).trim();
            const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
            if (m) {
                return `${m[3]}.${m[2]}.${m[1]}`;
            }
            const dt = new Date(str);
            return isNaN(dt.getTime()) ? str : formatDdMmRrrr(dt);
        }

        function getAddedDateIso(item) {
            if (!item) return '';
            if (item.addedDate && String(item.addedDate).trim() !== '') {
                return String(item.addedDate).trim();
            }
            if (item.updatedAt) {
                const dt = new Date(item.updatedAt);
                if (!isNaN(dt.getTime())) {
                    return formatLocalDate(dt);
                }
            }
            return '';
        }

        function getItemDateDisplay(item) {
            if (!item) return { openedBadgeText: 'OTVORENÉ', dateBadgeHtml: '', exportText: '' };

            const openedDateStr = item.opened && item.openedDate ? formatShortDateSk(item.openedDate) : '';
            const openedDateFullStr = item.opened && item.openedDate ? formatFullDateSk(item.openedDate) : '';
            const addedIso = getAddedDateIso(item);
            const addedDateStr = addedIso ? formatShortDateSk(addedIso) : '';
            const addedDateFullStr = addedIso ? formatFullDateSk(addedIso) : '';
            const depletedDateStr = ((Number(item.qty) || 0) === 0 && item.updatedAt) ? formatShortDateSk(item.updatedAt) : '';
            const depletedHtml = depletedDateStr ? ` <span class="added-date-pill">${REMOVED_TRAY_SVG}<span>${escapeHtml(depletedDateStr)}</span></span>` : '';

            if (item.opened && openedDateStr) {
                return {
                    openedBadgeText: `OTVORENÉ (${openedDateStr})`,
                    dateBadgeHtml: depletedHtml.trim(),
                    exportText: `Otvorené ${openedDateFullStr}`
                };
            }

            return {
                openedBadgeText: 'OTVORENÉ',
                dateBadgeHtml: (addedDateStr ? `<span class="added-date-pill">${ADDED_TRAY_SVG}<span>${escapeHtml(addedDateStr)}</span></span>` : '') + depletedHtml,
                exportText: addedDateFullStr ? `Vložené ${addedDateFullStr}` : ''
            };
        }

        function calculateDateAfterDaysFrom(baseDateStr, days) {
            const d = (baseDateStr && /^\d{4}-\d{2}-\d{2}$/.test(baseDateStr))
                ? new Date(baseDateStr + 'T00:00:00')
                : new Date();
            d.setHours(0, 0, 0, 0);
            d.setDate(d.getDate() + days);
            return formatLocalDate(d);
        }

        function onAfterOpenDaysInput(prefix) {
            const daysInput = document.getElementById(`${prefix}-after-open-input`);
            if (!daysInput) return;
            const days = parseAfterOpenDays(daysInput.value);
            if (days !== null) {
                const baseDate = document.getElementById(`${prefix}-opened-date-input`)?.value || '';
                setDateInputValue(`${prefix}-exp-input`, calculateDateAfterDaysFrom(baseDate, days));
            }
        }

        function handleOpenedDateChange(prefix) {
            const dateInp = document.getElementById(`${prefix}-opened-date-input`);
            const checkInp = document.getElementById(`${prefix}-opened-check`);
            if (!dateInp || !checkInp) return;
            syncDatePlaceholder(dateInp);
            const dateVal = dateInp.value;
            if (dateVal) {
                checkInp.checked = true;
                const days = parseAfterOpenDays(document.getElementById(`${prefix}-after-open-input`)?.value);
                if (days !== null) {
                    setDateInputValue(`${prefix}-exp-input`, calculateDateAfterDaysFrom(dateVal, days));
                }
            } else {
                checkInp.checked = false;
            }
        }

        function handleOpenedToggle(prefix) {
            const checkInp = document.getElementById(`${prefix}-opened-check`);
            const dateInp = document.getElementById(`${prefix}-opened-date-input`);
            if (!checkInp || !dateInp) return;
            if (checkInp.checked) {
                if (!dateInp.value) {
                    dateInp.value = formatLocalDate(new Date());
                }
                const days = parseAfterOpenDays(document.getElementById(`${prefix}-after-open-input`)?.value);
                if (days !== null) {
                    setDateInputValue(`${prefix}-exp-input`, calculateDateAfterDaysFrom(dateInp.value, days));
                }
            } else {
                dateInp.value = '';
            }
            syncDatePlaceholder(dateInp);
        }

        function getStoredAfterOpenDays(item) {
            if (!item || item.afterOpenDays === undefined || item.afterOpenDays === null || item.afterOpenDays === '') {
                return '';
            }
            const parsed = parseAfterOpenDays(item.afterOpenDays);
            return parsed !== null ? parsed : '';
        }

        function getAfterOpenBadgeHtml(item) {
            if (!item) return '';
            const days = getStoredAfterOpenDays(item);
            if (days !== '') {
                const label = days === 0
                    ? '⏱️ Po otvorení: 0 dní (dnes)'
                    : `⏱️ Po otvorení: ${days} dní`;
                return `<span class="badge badge-open-note">${label}</span>`;
            }
            if (item.afterOpenNote) {
                return `<span class="badge badge-open-note">⏱️ ${escapeHtml(item.afterOpenNote)}</span>`;
            }
            return '';
        }

        function isOverlayModalOpen() {
            const overlayModalIds = [
                'alerts-modal',
                'shopping-modal',
                'sources-modal',
                'global-search-modal',
                'batch-select-modal',
                'batch-open-modal',
                'edit-modal',
                'move-batch-modal',
                'voice-modal',
                'cloud-modal',
                'cloud-qr-modal',
                'cloud-pin-unlock-modal',
                'rooms-list-modal',
                'sound-modal',
                'management-modal'
            ];
            return overlayModalIds.some(id => {
                const el = document.getElementById(id);
                return el && el.style.display === 'flex';
            });
        }

        function shouldScannerDecode() {
            if (!isCameraRunning) return false;
            const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
            if (camOverlayOpen) {
                const higherModals = ['alerts-modal', 'shopping-modal', 'sources-modal', 'global-search-modal', 'batch-select-modal', 'batch-open-modal', 'move-batch-modal', 'voice-modal', 'management-modal', 'sound-modal', 'cloud-qr-modal', 'cloud-pin-unlock-modal', 'rooms-list-modal'];
                const blocked = higherModals.some(id => {
                    const el = document.getElementById(id);
                    return el && el.style.display === 'flex';
                });
                if (blocked) return false;
                if (buyCameraPurpose === 'CLOUD_QR') return true;
                return buyCameraPurpose === 'CODE' && buyScanActive;
            }
            if (isOverlayModalOpen()) return false;
            return document.getElementById('scanner-modal')?.style.display === 'flex';
        }

        function updateShoppingButton() {
            const btn = document.getElementById('btn-shopping');
            const countEl = document.getElementById('shopping-count');
            if (!btn || !countEl) return;
            const total = shoppingList.length;
            countEl.innerText = String(total);
            btn.classList.toggle('has-items', total > 0);
        }

        function hasRemainingStock(ean, name) {
            const cleanEan = normalizeCode(ean || '');
            if (cleanEan && !cleanEan.startsWith('BEZ-EAN-')) {
                if (findBatchesByEan(cleanEan, true).length > 0) return true;
            }
            const cleanName = String(name || '').trim().toLowerCase();
            if (!cleanName) return false;
            return Object.keys(inventory).some(k => {
                const it = inventory[k];
                return it && (Number(it.qty) || 0) > 0 && String(it.name || '').trim().toLowerCase() === cleanName;
            });
        }

        function saveShoppingAndSync() {
            lastLocalUpdate = Date.now();
            saveLastUpdateLocal();
            saveShoppingLocal();
            updateShoppingButton();
            const shopModal = document.getElementById('shopping-modal');
            if (shopModal && shopModal.style.display === 'flex') {
                renderShoppingModal();
            }
            pushToCloud();
        }

        function addItemToShoppingList(ean, name, qty = 1, showUndoToast = true) {
            const cleanEan = normalizeCode(ean || '');
            const cleanName = String(name || '').trim() || (cleanEan ? `Produkt (${cleanEan})` : 'Položka');
            const cleanQty = Math.max(1, parseInt(qty, 10) || 1);

            const existing = shoppingList.find(it => {
                if (cleanEan && !cleanEan.startsWith('BEZ-EAN-') && it.ean && !it.ean.startsWith('BEZ-EAN-')) {
                    const variants = getCodeVariants(cleanEan);
                    if (variants.includes(it.ean)) return true;
                }
                return it.name.trim().toLowerCase() === cleanName.toLowerCase();
            });

            if (existing) {
                if (showUndoToast) {
                    showToast(`🛒 Už je v nákupnom zozname: ${existing.name}`, 3000);
                }
                return existing.id;
            }

            const newItem = {
                id: 'shop_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
                ean: cleanEan.startsWith('BEZ-EAN-') ? '' : cleanEan,
                name: cleanName,
                qty: cleanQty,
                addedAt: Date.now()
            };
            shoppingList.unshift(newItem);
            saveShoppingAndSync();

            if (showUndoToast) {
                showToast(`🛒 Pridané do nákupného zoznamu: ${cleanName}`, 4500, () => {
                    shoppingList = shoppingList.filter(it => it.id !== newItem.id);
                    saveShoppingAndSync();
                });
            }
            return newItem.id;
        }

        function openShoppingModal() {
            unlockAudio();
            renderShoppingModal();
            document.getElementById('shopping-modal').style.display = 'flex';
            scrollModalToTop('shopping-modal');
        }

        function closeShoppingModal() {
            blurActiveElement();
            document.getElementById('shopping-modal').style.display = 'none';
            lastScanTime = Date.now();
        }

        async function resolveShoppingItemNameByEan(itemId, ean) {
            const cleanEan = normalizeCode(ean);
            if (!cleanEan || cleanEan.startsWith('BEZ-EAN-')) return;

            let resolvedName = '';
            const localMatch = findLocalName(cleanEan);
            if (localMatch && localMatch.name) {
                resolvedName = localMatch.name;
            } else {
                const variants = getCodeVariants(cleanEan);
                const dbs = ['off', 'obf', 'opf', 'fda'];
                for (const dbId of dbs) {
                    for (const v of variants) {
                        const res = await querySingleDatabase(dbId, v);
                        if (res) {
                            resolvedName = res;
                            break;
                        }
                    }
                    if (resolvedName) break;
                }
            }

            if (resolvedName) {
                const target = shoppingList.find(it => it.id === itemId);
                if (target) {
                    target.name = resolvedName;
                    saveToCatalog(cleanEan, resolvedName);
                    saveCatalogLocal();
                    saveShoppingAndSync();
                }
            }
        }

        function addManualShoppingItem() {
            const nameInp = document.getElementById('shopping-manual-input');
            const eanInp = document.getElementById('shopping-ean-input');
            const nameVal = nameInp ? nameInp.value.trim() : '';
            const eanVal = eanInp ? normalizeCode(eanInp.value) : '';
            if (!nameVal && !eanVal) return;
            if (nameInp) nameInp.value = '';
            if (eanInp) eanInp.value = '';
            const itemId = addItemToShoppingList(eanVal, nameVal, 1, false);
            playBeep('IN');
            if (!nameVal && eanVal) {
                resolveShoppingItemNameByEan(itemId, eanVal);
            }
        }

        function changeShoppingItemQty(id, delta) {
            const item = shoppingList.find(it => it.id === id);
            if (!item) return;
            item.qty = Math.max(1, (Number(item.qty) || 1) + delta);
            saveShoppingAndSync();
        }

        function removeShoppingItem(id) {
            shoppingList = shoppingList.filter(it => it.id !== id);
            saveShoppingAndSync();
        }

        function clearShoppingList() {
            if (!shoppingList.length) return;
            if (!confirm('Naozaj chcete vyčistiť celý nákupný zoznam pre túto zásobáreň?')) return;
            shoppingList = [];
            saveShoppingAndSync();
        }

        async function buyFromShoppingList(id) {
            const item = shoppingList.find(it => it.id === id);
            if (!item) return;
            closeShoppingModal();
            await openPurchaseModal(false);
            activeShoppingItemId = id;
            purchaseNameManuallyEdited = true;
            document.getElementById('buy-name-input').value = item.name || '';
            document.getElementById('buy-qty-input').value = String(Math.max(1, Number(item.qty) || 1));
            if (item.ean && !item.ean.startsWith('BEZ-EAN-')) {
                lookupPurchaseCode(item.ean);
            }
        }

        function renderShoppingModal() {
            const fridgeLabelEl = document.getElementById('shopping-fridge-label');
            const listEl = document.getElementById('shopping-list');
            const clearBtn = document.getElementById('btn-clear-shopping');
            if (!listEl) return;

            if (fridgeLabelEl) {
                fridgeLabelEl.innerText = `🧊 ${getCurrentRoomLabel()}`;
            }
            if (clearBtn) {
                clearBtn.style.display = shoppingList.length > 0 ? 'inline-flex' : 'none';
            }

            if (shoppingList.length === 0) {
                listEl.innerHTML = `<div class="alerts-empty-msg">✅ Nákupný zoznam pre túto zásobáreň je prázdny.</div>`;
                return;
            }

            listEl.innerHTML = '';
            shoppingList.forEach(item => {
                const row = document.createElement('div');
                row.className = 'shopping-item-row';

                const info = document.createElement('div');
                info.className = 'shopping-item-info';
                info.innerHTML = `<div class="shopping-item-name">${escapeHtml(item.name)}</div>` +
                    (item.ean ? `<div class="shopping-item-ean">EAN: ${escapeHtml(item.ean)}</div>` : '');

                const ctrls = document.createElement('div');
                ctrls.className = 'shopping-item-controls';

                const stepper = document.createElement('div');
                stepper.className = 'shop-qty-stepper';

                const minusBtn = document.createElement('button');
                minusBtn.type = 'button';
                minusBtn.className = 'shop-qty-btn';
                minusBtn.innerText = '−';
                minusBtn.onclick = () => changeShoppingItemQty(item.id, -1);

                const qtySpan = document.createElement('span');
                qtySpan.className = 'shop-qty-val';
                qtySpan.innerText = `${item.qty}`;

                const plusBtn = document.createElement('button');
                plusBtn.type = 'button';
                plusBtn.className = 'shop-qty-btn';
                plusBtn.innerText = '+';
                plusBtn.onclick = () => changeShoppingItemQty(item.id, 1);

                stepper.appendChild(minusBtn);
                stepper.appendChild(qtySpan);
                stepper.appendChild(plusBtn);

                const buyBtn = document.createElement('button');
                buyBtn.type = 'button';
                buyBtn.className = 'shop-buy-btn';
                buyBtn.innerText = '+✓';
                buyBtn.title = 'Pridať do zásob a odškrtnúť si';
                buyBtn.onclick = () => buyFromShoppingList(item.id);

                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'shop-del-btn';
                delBtn.innerText = '✓';
                delBtn.title = 'Iba odškrtnúť';
                delBtn.onclick = () => removeShoppingItem(item.id);

                ctrls.appendChild(stepper);
                ctrls.appendChild(buyBtn);
                ctrls.appendChild(delBtn);

                row.appendChild(info);
                row.appendChild(ctrls);
                listEl.appendChild(row);
            });
        }

        function getAlertBuckets() {
            const expiredKeys = [];
            const soonKeys = [];
            const openedKeys = [];

            Object.keys(inventory).forEach(code => {
                const item = inventory[code];
                if (!item || (Number(item.qty) || 0) <= 0) return;

                const expState = getExpiryState(item.expiry);
                if (expState === 'expired') {
                    expiredKeys.push(code);
                } else if (expState === 'exp-soon') {
                    soonKeys.push(code);
                } else if (item.opened) {
                    openedKeys.push(code);
                }
            });

            const sortAlertKeys = (a, b) => {
                const itemA = inventory[a];
                const itemB = inventory[b];
                if (itemA.expiry && itemB.expiry) {
                    const cmp = itemA.expiry.localeCompare(itemB.expiry);
                    if (cmp !== 0) return cmp;
                } else if (itemA.expiry && !itemB.expiry) {
                    return -1;
                } else if (!itemA.expiry && itemB.expiry) {
                    return 1;
                }
                return (Number(itemA.itemNumber) || 999999) - (Number(itemB.itemNumber) || 999999);
            };

            expiredKeys.sort(sortAlertKeys);
            soonKeys.sort(sortAlertKeys);
            openedKeys.sort(sortAlertKeys);

            const total = expiredKeys.length + soonKeys.length + openedKeys.length;
            return { expiredKeys, soonKeys, openedKeys, total };
        }

        function updateAlertsButton() {
            const btn = document.getElementById('btn-alerts');
            const countEl = document.getElementById('alerts-count');
            if (!btn || !countEl) return;

            const { total } = getAlertBuckets();
            countEl.innerText = String(total);
            btn.classList.toggle('has-alerts', total > 0);
        }

        function openAlertsModal() {
            unlockAudio();
            renderAlertsModal();
            document.getElementById('alerts-modal').style.display = 'flex';
            scrollModalToTop('alerts-modal');
        }

        function closeAlertsModal() {
            document.getElementById('alerts-modal').style.display = 'none';
            lastScanTime = Date.now();
        }

        function deductFromAlerts(batchKey) {
            unlockAudio();
            deductFromBatch(batchKey, 1);
            renderAlertsModal();
        }

        function editFromAlerts(batchKey) {
            closeAlertsModal();
            openEditModal(batchKey);
        }

        function renderAlertsModal() {
            const fridgeLabelEl = document.getElementById('alerts-fridge-label');
            const bodyEl = document.getElementById('alerts-body');
            if (!bodyEl) return;

            if (fridgeLabelEl) {
                fridgeLabelEl.innerText = `🧊 ${getCurrentRoomLabel()}`;
            }

            const { expiredKeys, soonKeys, openedKeys, total } = getAlertBuckets();

            if (total === 0) {
                bodyEl.innerHTML = `<div class="alerts-empty-msg">✅ Všetko v poriadku! V zásobárni momentálne nič nekončí ani nie je otvorené.</div>`;
                return;
            }

            const renderSection = (title, cssClass, keys) => {
                if (!keys.length) return '';
                const rowsHtml = keys.map(code => {
                    const item = inventory[code];
                    const qty = Number(item.qty) || 0;
                    const dateInfo = getItemDateDisplay(item);
                    const safeCodeAttr = escapeHtml(code);

                    let datePartHtml = '';
                    if (item.expiry) {
                        datePartHtml += getExpiryBadgeHtml(item.expiry);
                    }
                    if (item.opened) {
                        datePartHtml += `<span class="badge badge-open">${escapeHtml(dateInfo.openedBadgeText)}</span>`;
                    } else if (!item.expiry && dateInfo.dateBadgeHtml) {
                        datePartHtml += dateInfo.dateBadgeHtml;
                    }
                    if (!datePartHtml) {
                        datePartHtml = `<span class="badge badge-exp-ok">Bez dátumu spotreby</span>`;
                    }

                    return `
                        <div class="alerts-item-row">
                            <div class="alerts-item-info" data-code="${safeCodeAttr}" onclick="editFromAlerts(this.dataset.code)">
                                <div class="alerts-item-name">${escapeHtml(item.name || 'Produkt')}</div>
                                <div class="alerts-item-meta">
                                    ${item.itemNumber ? `<span class="badge badge-num">#${escapeHtml(String(item.itemNumber))}</span>` : ''}
                                    ${datePartHtml}
                                </div>
                            </div>
                            <div class="alerts-item-actions">
                                <span class="alerts-qty-pill">${qty} ks</span>
                                <button type="button" class="alerts-act-btn deduct" data-code="${safeCodeAttr}" onclick="deductFromAlerts(this.dataset.code)">−</button>
                            </div>
                        </div>
                    `;
                }).join('');

                return `
                    <div class="alerts-section ${cssClass}">
                        <div class="alerts-section-title">
                            <span>${title}</span>
                            <span>${keys.length}</span>
                        </div>
                        ${rowsHtml}
                    </div>
                `;
            };

            bodyEl.innerHTML =
                renderSection('🔴 Po záruke', 'sec-expired', expiredKeys) +
                renderSection('🟠 Končí dnes alebo do 3 dní', 'sec-soon', soonKeys) +
                renderSection('🟡 Otvorené balenia', 'sec-opened', openedKeys);
        }

        async function attachCameraBlockTo(slotId) {
            const slot = document.getElementById(slotId);
            const block = document.getElementById('shared-camera-block');
            if (!slot || !block) return;
            if (block.parentElement !== slot) {
                if (isCameraRunning) {
                    await stopCamera(true);
                }
                slot.appendChild(block);
            }
        }

        function updateLaserLineVisibility() {
            const laser = document.getElementById('reader-laser-line');
            const camOverlay = document.getElementById('camera-overlay-modal');
            const tapHint = document.getElementById('camera-tap-hint');
            const camWrapper = document.querySelector('#shared-camera-block .camera-wrapper');
            const camOverlayOpen = camOverlay?.style.display === 'flex';
            const isAiTapMode = camOverlayOpen && (buyCameraPurpose === 'NAME' || buyCameraPurpose === 'EXP');

            if (camOverlay) {
                camOverlay.classList.toggle('qr-square-mode', camOverlayOpen && buyCameraPurpose === 'CLOUD_QR');
            }
            if (tapHint) {
                tapHint.style.display = isAiTapMode ? 'block' : 'none';
            }
            if (camWrapper) {
                camWrapper.classList.toggle('tap-active', isAiTapMode);
            }
            if (!laser) return;
            if (camOverlayOpen) {
                laser.style.display = (buyCameraPurpose === 'CODE' && buyScanActive) ? 'block' : 'none';
            } else {
                laser.style.display = 'block';
            }
        }

        function onCameraPreviewTap() {
            const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
            if (!camOverlayOpen) return;
            if (buyCameraPurpose !== 'NAME' && buyCameraPurpose !== 'EXP') return;

            const camWrapper = document.querySelector('#shared-camera-block .camera-wrapper');
            if (camWrapper) {
                camWrapper.classList.add('shutter-flash');
                setTimeout(() => camWrapper.classList.remove('shutter-flash'), 180);
            }

            if (buyCameraPurpose === 'NAME') {
                captureBuyNameFromOverlay();
            } else {
                captureBuyDateFromOverlay();
            }
        }

        async function openScannerModal(mode = 'OUT') {
            unlockAudio();
            if (mode === 'IN') {
                await openPurchaseModal();
                return;
            }
            document.getElementById('camera-overlay-modal').style.display = 'none';
            document.getElementById('buy-modal').style.display = 'none';
            setBuyScanActive(false);
            setMode('OUT');
            await attachCameraBlockTo('scanner-camera-slot');
            updateLaserLineVisibility();
            document.getElementById('scanner-modal').style.display = 'flex';
            scrollModalToTop('scanner-modal');
            if (!isCameraRunning) {
                if (cameras.length > 0) {
                    startSelectedCamera();
                } else {
                    initCameras();
                }
            }
        }

        async function closeScannerModal() {
            blurActiveElement();
            await stopCamera(true);
            document.getElementById('scanner-modal').style.display = 'none';
        }

        function openManagementModal() {
            const feedbackEl = document.getElementById('mgmt-feedback');
            if (feedbackEl) feedbackEl.style.display = 'none';
            document.getElementById('management-modal').style.display = 'flex';
            scrollModalToTop('management-modal');
        }

        function closeManagementModal() {
            document.getElementById('management-modal').style.display = 'none';
            lastScanTime = Date.now();
        }

        function updateSoundModalButtons() {
            const btns = document.querySelectorAll('#sound-vol-grid .sound-vol-btn');
            btns.forEach(btn => {
                const v = Number(btn.dataset.vol);
                btn.classList.toggle('active', Math.abs(v - appSoundVolume) < 0.01);
            });
        }

        function setAppSoundVolume(vol) {
            const num = Number(vol);
            appSoundVolume = Number.isFinite(num) && num >= 0 && num <= 1 ? num : 1.0;
            localStorage.setItem('fridge_sound_volume', String(appSoundVolume));
            updateSoundModalButtons();
            if (appSoundVolume > 0) {
                playBeep('IN', true);
            }
        }

        function openSoundModal() {
            unlockAudio();
            updateSoundModalButtons();
            document.getElementById('sound-modal').style.display = 'flex';
            scrollModalToTop('sound-modal');
        }

        function closeSoundModal() {
            document.getElementById('sound-modal').style.display = 'none';
            lastScanTime = Date.now();
        }

        function normalizeCode(raw) {
            return String(raw || '').trim().replace(/\s+/g, '');
        }

        function parseGs1Expiry6(yymmdd) {
            if (!/^\d{6}$/.test(yymmdd)) return '';
            const yy = Number(yymmdd.slice(0, 2));
            const mm = Number(yymmdd.slice(2, 4));
            let dd = Number(yymmdd.slice(4, 6));
            if (mm < 1 || mm > 12) return '';
            const year = 2000 + yy;
            const lastDay = new Date(year, mm, 0).getDate();
            if (dd === 0) {
                dd = lastDay;
            } else if (dd < 1 || dd > lastDay) {
                return '';
            }
            return `${year}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
        }

        function parseScannedBarcode(rawText, formatName = '') {
            const rawStr = String(rawText || '').trim().replace(/^\]d2/i, '');
            const cleanNoFnc1 = rawStr.replace(/\x1d/g, '');
            const gs1Match = /^01(\d{14})(.*)$/.exec(cleanNoFnc1);

            if (gs1Match) {
                const gtin14 = gs1Match[1];
                const ean = gtin14.startsWith('0') ? gtin14.slice(1) : gtin14;
                const restClean = gs1Match[2] || '';

                const rawGs1Match = /^01\d{14}(.*)$/.exec(rawStr);
                const restWithFnc1 = rawGs1Match ? (rawGs1Match[1] || '') : restClean;

                let expiry = '';
                const fnc1ExpiryRegex = /(?:^|\x1d)17(\d{6})/g;
                let match;
                while ((match = fnc1ExpiryRegex.exec(restWithFnc1)) !== null) {
                    const candidate = parseGs1Expiry6(match[1]);
                    if (candidate) {
                        expiry = candidate;
                        break;
                    }
                }

                if (!expiry) {
                    const fallbackExpiryRegex = /17(\d{6})/g;
                    while ((match = fallbackExpiryRegex.exec(restClean)) !== null) {
                        const candidate = parseGs1Expiry6(match[1]);
                        if (candidate) {
                            expiry = candidate;
                            break;
                        }
                    }
                }

                return { ean, expiry, isGs1: true, hasGtin: true };
            }

            const isDataMatrix = /data.?matrix/i.test(String(formatName || '')) || rawStr.includes('\x1d');
            if (isDataMatrix || /^17\d{6}/.test(cleanNoFnc1)) {
                let expiry = '';
                const fnc1Exp = /(?:^|\x1d)17(\d{6})/.exec(rawStr);
                if (fnc1Exp) {
                    expiry = parseGs1Expiry6(fnc1Exp[1]);
                } else {
                    const cleanExp = /(?:^|[^\d])17(\d{6})/.exec(cleanNoFnc1);
                    if (cleanExp) {
                        expiry = parseGs1Expiry6(cleanExp[1]);
                    }
                }
                if (expiry) {
                    return { ean: '', expiry, isGs1: true, hasGtin: false };
                }
            }

            return { ean: normalizeCode(cleanNoFnc1), expiry: '', isGs1: false, hasGtin: false };
        }

        function getCodeVariants(rawCode) {
            const code = normalizeCode(rawCode);
            if (!code) return [];
            const variants = [code];
            if (/^\d+$/.test(code)) {
                if (code.startsWith('0') && code.length > 1) {
                    const withoutZero = code.slice(1);
                    if (!variants.includes(withoutZero)) variants.push(withoutZero);
                } else if (!code.startsWith('0')) {
                    const withZero = '0' + code;
                    if (!variants.includes(withZero)) variants.push(withZero);
                }
            }
            return variants;
        }

        function isPlaceholderName(name, code) {
            const trimmed = String(name || '').trim();
            if (!trimmed) return true;
            if (code && trimmed === `Produkt (${code})`) return true;
            return /^Produkt \(\d+\)$/.test(trimmed) || /^Položka #\d+$/.test(trimmed);
        }

        function saveToCatalog(ean, name) {
            const cleanEan = normalizeCode(ean);
            if (!cleanEan || cleanEan.startsWith('BEZ-EAN-') || isBatchKey(cleanEan) || isPlaceholderName(name, cleanEan)) {
                return false;
            }
            const cleanName = String(name).trim();
            if (productCatalog[cleanEan] !== cleanName) {
                productCatalog[cleanEan] = cleanName;
                return true;
            }
            return false;
        }

        function syncInventoryToCatalog() {
            let changed = false;
            Object.keys(inventory).forEach(key => {
                const item = inventory[key];
                const ean = getItemEan(key, item);
                if (item && saveToCatalog(ean, item.name)) {
                    changed = true;
                }
            });
            if (changed) {
                saveCatalogLocal();
            }
        }

        function findBatchesByEan(rawCode, onlyPositiveQty = false) {
            const variants = getCodeVariants(rawCode);
            if (!variants.length) return [];
            return Object.keys(inventory).filter(k => {
                const item = inventory[k];
                if (!item) return false;
                if (onlyPositiveQty && (Number(item.qty) || 0) <= 0) return false;
                const itemEan = getItemEan(k, item);
                return variants.includes(itemEan);
            });
        }

        function findLocalName(rawCode) {
            const variants = getCodeVariants(rawCode);
            for (const v of variants) {
                const catName = productCatalog[v];
                if (catName && !isPlaceholderName(catName, v)) {
                    return { name: catName.trim(), source: 'Katalóg', matchedCode: v };
                }
            }
            const matchingKeys = findBatchesByEan(rawCode, false);
            for (const k of matchingKeys) {
                const item = inventory[k];
                const ean = getItemEan(k, item);
                if (item && !isPlaceholderName(item.name, ean)) {
                    return { name: item.name.trim(), source: 'Inventár', matchedCode: ean };
                }
            }
            return null;
        }

        function isValidEanChecksum(code, isGs1 = false) {
            if (!code) return false;
            if (code.startsWith('BEZ-EAN-')) return true;
            if (/^\d{8}$|^\d{12}$|^\d{13}$|^\d{14}$/.test(code)) {
                const digits = code.split('').map(Number);
                const checkDigit = digits.pop();
                let sum = 0;
                digits.reverse().forEach((d, idx) => {
                    sum += d * (idx % 2 === 0 ? 3 : 1);
                });
                const calc = (10 - (sum % 10)) % 10;
                if (calc === checkDigit) return true;
            }
            return isGs1 && /^\d{13,14}$/.test(code);
        }

        function playBeep(type, isTest = false) {
            try {
                const vol = isTest && appSoundVolume <= 0 ? 0.7 : appSoundVolume;
                if (vol <= 0) return;

                unlockAudio();
                if (!sharedAudioCtx) return;

                const now = sharedAudioCtx.currentTime;
                const scheduleTone = (oscType, freqStart, freqEnd, startOffset, duration, gainPeak) => {
                    const osc = sharedAudioCtx.createOscillator();
                    const gain = sharedAudioCtx.createGain();
                    osc.type = oscType;
                    osc.frequency.setValueAtTime(freqStart, now + startOffset);
                    if (freqEnd !== freqStart) {
                        osc.frequency.setValueAtTime(freqEnd, now + startOffset + duration * 0.45);
                    }
                    gain.gain.setValueAtTime(0.0001, now + startOffset);
                    gain.gain.linearRampToValueAtTime(gainPeak * vol, now + startOffset + 0.015);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
                    osc.connect(gain);
                    gain.connect(sharedAudioCtx.destination);
                    osc.start(now + startOffset);
                    osc.stop(now + startOffset + duration + 0.02);
                };

                if (type === 'ERR') {
                    scheduleTone('sawtooth', 190, 150, 0, 0.15, 0.34);
                    scheduleTone('sawtooth', 175, 135, 0.17, 0.17, 0.34);
                } else if (type === 'SNAP') {
                    scheduleTone('sine', 1046, 1046, 0, 0.065, 0.3);
                    scheduleTone('sine', 1318, 1318, 0.085, 0.075, 0.3);
                } else if (type === 'OUT') {
                    scheduleTone('triangle', 784, 523, 0, 0.24, 0.34);
                } else {
                    scheduleTone('triangle', 587, 880, 0, 0.24, 0.34);
                }
            } catch (e) {}
        }

        function setMode(mode) {
            unlockAudio();
            const safeMode = mode === 'IN' ? 'IN' : 'OUT';
            currentMode = safeMode;
            updateLaserLineVisibility();
        }

        function updateLastScannedBar(actionText, colorHex) {
            const bar = document.getElementById('last-scanned-bar');
            const txt = document.getElementById('last-scanned-text');
            if (!bar || !txt) return;
            bar.style.display = 'block';
            bar.style.borderLeftColor = colorHex;
            txt.innerText = actionText;
        }

        function highlightAndSaveItem(batchKey) {
            highlightedCode = batchKey;
            clearTimeout(highlightTimer);
            saveAndRender();

            const listEl = document.getElementById('inv-list');
            const targetEl = Array.from(listEl.children).find(el => el.dataset.code === batchKey);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            highlightTimer = setTimeout(() => {
                highlightedCode = null;
                document.querySelectorAll('.inv-item.just-scanned').forEach(el => el.classList.remove('just-scanned'));
            }, 4000);
        }

        function sortBatchesForConsumption(batchKeys) {
            return [...batchKeys].sort((a, b) => {
                const itemA = inventory[a];
                const itemB = inventory[b];
                if (!!itemA.opened !== !!itemB.opened) {
                    return itemB.opened ? 1 : -1;
                }
                if (itemA.expiry && itemB.expiry) {
                    const cmp = itemA.expiry.localeCompare(itemB.expiry);
                    if (cmp !== 0) return cmp;
                } else if (itemA.expiry && !itemB.expiry) {
                    return -1;
                } else if (!itemA.expiry && itemB.expiry) {
                    return 1;
                }
                return (Number(itemA.itemNumber) || 999999) - (Number(itemB.itemNumber) || 999999);
            });
        }

        function openBatchSelectModal(batchKeys, titleName) {
            const sortedKeys = sortBatchesForConsumption(batchKeys);
            const titleEl = document.getElementById('batch-select-title');
            const descEl = document.getElementById('batch-select-desc');
            const listEl = document.getElementById('batch-select-list');

            activeBatchOpenKey = null;
            selectedBatchKey = sortedKeys[0] || null;
            const openModal = document.getElementById('batch-open-modal');
            if (openModal) openModal.style.display = 'none';

            titleEl.innerText = `🔴 Výsledky pre: ${titleName}`;
            if (descEl) {
                descEl.innerText = 'Vyberte položku a zvoľte akciu dole:';
            }
            listEl.innerHTML = '';

            sortedKeys.forEach((key, idx) => {
                const item = inventory[key];
                if (!item) return;
                const qty = Number(item.qty) || 0;
                const isRec = idx === 0 && sortedKeys.length > 1;
                const dateInfo = getItemDateDisplay(item);

                const btn = document.createElement('div');
                btn.className = 'batch-btn' + (isRec ? ' recommended' : '') + (key === selectedBatchKey ? ' selected' : '');
                btn.dataset.key = key;
                btn.onclick = () => selectBatchRow(key);

                const expBadge = item.expiry
                    ? getExpiryBadgeHtml(item.expiry)
                    : '<span class="badge badge-exp-ok">Bez dátumu spotreby</span>';

                btn.innerHTML = `
                    <div class="batch-btn-info">
                        <div class="batch-btn-title">${escapeHtml(item.name || 'Produkt')}</div>
                        <div class="batch-btn-meta">
                            ${isRec ? '<span class="badge badge-rec">⭐ ODPORÚČANÁ</span>' : ''}
                            ${item.itemNumber ? `<span class="badge badge-num">#${escapeHtml(String(item.itemNumber))}</span>` : ''}
                            ${item.opened ? `<span class="badge badge-open">${escapeHtml(dateInfo.openedBadgeText)}</span>` : ''}
                            ${getAfterOpenBadgeHtml(item)}
                            ${expBadge}
                            ${dateInfo.dateBadgeHtml}
                        </div>
                    </div>
                    <div class="batch-btn-qty">${qty} ks</div>
                `;

                listEl.appendChild(btn);
            });

            document.getElementById('batch-select-modal').style.display = 'flex';
            scrollModalToTop('batch-select-modal');
            updateStatus('🔴 Výsledky pre výber', 'Vyberte položku a zvoľte akciu dole');
        }

        function selectBatchRow(key) {
            selectedBatchKey = key;
            closeBatchOpenPanel();
            document.querySelectorAll('#batch-select-list .batch-btn').forEach(el => {
                el.classList.toggle('selected', el.dataset.key === key);
            });
        }

        function openSelectedBatchEditor() {
            if (!selectedBatchKey || !inventory[selectedBatchKey]) return;
            openBatchOpenEditor(selectedBatchKey);
        }

        function openBatchOpenEditor(batchKey) {
            const item = inventory[batchKey];
            if (!item) return;
            activeBatchOpenKey = batchKey;

            const openModal = document.getElementById('batch-open-modal');
            const titleEl = document.getElementById('batch-open-item-title');
            const consumeInp = document.getElementById('batch-consume-qty-input');
            const checkInp = document.getElementById('batch-opened-check');
            const dateInp = document.getElementById('batch-opened-date-input');
            const daysInp = document.getElementById('batch-after-open-input');

            if (titleEl) {
                const numText = item.itemNumber ? ` (#${item.itemNumber})` : '';
                const qtyText = ` • ${Number(item.qty) || 0} ks`;
                titleEl.innerText = `🟡 Zmena pre: ${item.name || 'Produkt'}${numText}${qtyText}`;
            }

            if (consumeInp) {
                consumeInp.value = '0';
                consumeInp.max = String(Math.max(0, Number(item.qty) || 0));
            }
            if (checkInp) checkInp.checked = true;
            if (dateInp) {
                dateInp.value = (item.opened && item.openedDate) ? item.openedDate : formatLocalDate(new Date());
                syncDatePlaceholder(dateInp);
            }
            if (daysInp) {
                const storedDays = getStoredAfterOpenDays(item);
                daysInp.value = storedDays !== '' ? storedDays : '';
            }

            onBatchAfterOpenDaysInput();
            if (openModal) {
                openModal.style.display = 'flex';
                scrollModalToTop('batch-open-modal');
            }
        }

        function closeBatchOpenPanel() {
            activeBatchOpenKey = null;
            const openModal = document.getElementById('batch-open-modal');
            if (openModal) openModal.style.display = 'none';
        }

        function changeBatchConsumeQty(delta) {
            const inp = document.getElementById('batch-consume-qty-input');
            if (!inp) return;
            const maxQty = activeBatchOpenKey && inventory[activeBatchOpenKey]
                ? Math.max(0, Number(inventory[activeBatchOpenKey].qty) || 0)
                : 0;
            const current = parseInt(inp.value, 10) || 0;
            inp.value = String(Math.min(maxQty, Math.max(0, current + delta)));
        }

        function handleBatchOpenedToggle() {
            const checkInp = document.getElementById('batch-opened-check');
            const dateInp = document.getElementById('batch-opened-date-input');
            if (!checkInp || !dateInp) return;
            if (checkInp.checked) {
                if (!dateInp.value) {
                    dateInp.value = formatLocalDate(new Date());
                }
            } else {
                dateInp.value = '';
            }
            syncDatePlaceholder(dateInp);
        }

        function handleBatchOpenedDateChange() {
            const dateInp = document.getElementById('batch-opened-date-input');
            const checkInp = document.getElementById('batch-opened-check');
            if (!dateInp || !checkInp) return;
            syncDatePlaceholder(dateInp);
            checkInp.checked = !!dateInp.value;
        }

        function changeBatchAfterOpenDays(delta) {
            const inp = document.getElementById('batch-after-open-input');
            if (!inp) return;
            const raw = String(inp.value || '').trim();

            if (delta > 0) {
                if (raw === '') {
                    inp.value = '0';
                } else {
                    const num = Math.max(0, parseInt(raw, 10) || 0);
                    inp.value = String(num + delta);
                }
            } else if (delta < 0) {
                if (raw === '') {
                    inp.value = '';
                } else {
                    const num = parseInt(raw, 10);
                    if (!Number.isFinite(num) || num <= 0) {
                        inp.value = '';
                    } else {
                        inp.value = String(num - 1);
                    }
                }
            }

            onBatchAfterOpenDaysInput();
        }

        function onBatchAfterOpenDaysInput() {
            const daysInp = document.getElementById('batch-after-open-input');
            const dateInp = document.getElementById('batch-opened-date-input');
            if (!daysInp || !dateInp) return;
            const days = parseAfterOpenDays(daysInp.value);
            if (days !== null && dateInp.value) {
                calculateDateAfterDaysFrom(dateInp.value, days);
            }
        }

        function saveBatchOpenState() {
            if (!activeBatchOpenKey || !inventory[activeBatchOpenKey]) return;
            const targetKey = activeBatchOpenKey;
            const item = inventory[targetKey];

            const currentQty = Math.max(0, Number(item.qty) || 0);
            const consumeInp = document.getElementById('batch-consume-qty-input');
            const consumeQty = Math.min(currentQty, Math.max(0, parseInt(consumeInp ? consumeInp.value : '0', 10) || 0));
            const newQty = Math.max(0, currentQty - consumeQty);

            const checkInp = document.getElementById('batch-opened-check');
            const dateInp = document.getElementById('batch-opened-date-input');
            const daysInp = document.getElementById('batch-after-open-input');

            item.qty = newQty;

            if (newQty === 0) {
                item.opened = false;
                delete item.openedDate;
                const itemEan = getItemEan(targetKey, item);
                if (!hasRemainingStock(itemEan, item.name)) {
                    addItemToShoppingList(itemEan, item.name, 1, true);
                }
            } else {
                item.opened = !!(checkInp && checkInp.checked);
                if (item.opened) {
                    item.openedDate = (dateInp && dateInp.value) ? dateInp.value : formatLocalDate(new Date());
                } else {
                    delete item.openedDate;
                }

                item.afterOpenDays = parseAfterOpenDays(daysInp ? daysInp.value : '');
                if (item.opened && item.afterOpenDays !== null) {
                    item.expiry = calculateDateAfterDaysFrom(item.openedDate, item.afterOpenDays);
                }
            }

            item.updatedAt = Date.now();
            item.updatedTime = new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });

            closeBatchOpenPanel();
            closeBatchSelectModal();
            playBeep(newQty === 0 ? 'OUT' : 'IN');
            const numLabel = item.itemNumber ? ` (#${item.itemNumber})` : '';
            const deductInfo = consumeQty > 0 ? ` (-${consumeQty} ks)` : '';
            const msg = newQty === 0
                ? `🔴 Spotrebované: ${item.name}${numLabel}${deductInfo}`
                : (item.opened
                    ? `🟡 Otvorené: ${item.name}${numLabel}${deductInfo}`
                    : `✅ Upravené: ${item.name}${numLabel}${deductInfo}`);
            showToast(msg);
            updateStatus(msg, `Zostáva: ${item.qty} ks`, true);
            updateLastScannedBar(msg, newQty === 0 ? '#ef4444' : '#eab308');
            highlightAndSaveItem(targetKey);
        }

        function consumeSelectedBatch() {
            if (!selectedBatchKey || !inventory[selectedBatchKey]) return;
            const item = inventory[selectedBatchKey];
            const qty = Number(item.qty) || 0;
            if (qty <= 0) {
                playBeep('ERR');
                return;
            }
            const keyToDeduct = selectedBatchKey;
            closeBatchSelectModal();
            deductFromBatch(keyToDeduct, qty);
        }

        function closeBatchSelectModal() {
            closeBatchOpenPanel();
            selectedBatchKey = null;
            document.getElementById('batch-select-modal').style.display = 'none';
            lastScanTime = Date.now();
        }

        function deductFromBatch(batchKey, qtyDelta = 1) {
            const item = inventory[batchKey];
            if (!item || (Number(item.qty) || 0) <= 0) {
                playBeep('ERR');
                document.body.classList.add('flash-error');
                setTimeout(() => document.body.classList.remove('flash-error'), 400);
                updateStatus('⛔ Položka má 0 ks!', 'Prepnite na zelený NÁKUP pre vklad dnu', true);
                return;
            }

            const currentQty = Number(item.qty) || 0;
            playBeep('OUT');

            item.qty = Math.max(0, currentQty - qtyDelta);
            if (item.qty === 0) {
                item.opened = false;
                delete item.openedDate;
            }

            item.updatedAt = Date.now();
            item.updatedTime = new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });

            lastScannedCode = batchKey;

            if (item.qty === 0) {
                const itemEan = getItemEan(batchKey, item);
                if (!hasRemainingStock(itemEan, item.name)) {
                    addItemToShoppingList(itemEan, item.name, 1, true);
                }
            }

            const numLabel = item.itemNumber ? ` (#${item.itemNumber})` : '';
            updateStatus(`🔴 -${qtyDelta} ks: ${item.name}${numLabel}`, `Zostáva: ${item.qty} ks`, true);
            updateLastScannedBar(`🔴 -${qtyDelta} ks: ${item.name}${numLabel} (Zostáva: ${item.qty} ks)`, '#ef4444');
            highlightAndSaveItem(batchKey);
        }

        function createNewBatchRecord(ean, name, qtyDelta, exp = '', afterOpenDays = null, isOpened = false, openedDate = '', addedDate = '') {
            const cleanEan = normalizeCode(ean);
            const assignedNum = allocateNextItemNumber();
            const batchKey = createBatchKey(assignedNum, cleanEan);
            const finalName = (name && String(name).trim()) ? String(name).trim() : `Produkt (${cleanEan})`;
            const todayIso = formatLocalDate(new Date());
            const finalAddedDate = (addedDate && String(addedDate).trim()) ? String(addedDate).trim() : todayIso;

            const newRecord = {
                ean: cleanEan,
                itemNumber: assignedNum,
                name: finalName,
                qty: Math.max(1, parseInt(qtyDelta, 10) || 1),
                initialQty: Math.max(1, parseInt(qtyDelta, 10) || 1),
                opened: !!isOpened,
                expiry: exp || '',
                afterOpenDays: parseAfterOpenDays(afterOpenDays),
                addedDate: finalAddedDate,
                updatedAt: Date.now(),
                updatedTime: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' })
            };

            if (isOpened) {
                newRecord.openedDate = (openedDate && String(openedDate).trim()) ? String(openedDate).trim() : todayIso;
            }

            inventory[batchKey] = newRecord;

            if (!isPlaceholderName(finalName, cleanEan)) {
                saveToCatalog(cleanEan, finalName);
                saveCatalogLocal();
            }

            return batchKey;
        }

        function applyDecodedCloudSettings(parsedObj) {
            const urlInput = document.getElementById('cloud-url-input');
            const roomInput = document.getElementById('cloud-room-input');
            const secretInput = document.getElementById('cloud-secret-input');
            const geminiInput = document.getElementById('cloud-gemini-key-input');

            if (urlInput) urlInput.value = String(parsedObj.url || '').trim();
            if (roomInput) roomInput.value = String(parsedObj.room || '').trim().toLowerCase();
            if (secretInput) secretInput.value = String(parsedObj.secret || '').trim();
            if (geminiInput) geminiInput.value = String(parsedObj.geminiKey || '').trim();
        }

        async function processScannedResult(parsed, fromCamera = false) {
            const scannedCode = normalizeCode(parsed.ean || '');
            const scannedExpiry = parsed.expiry || '';
            if (!scannedCode && !(parsed.isGs1 && scannedExpiry)) return;

            const now = Date.now();
            const dedupeKey = scannedCode || `EXP_${scannedExpiry}`;
            if (fromCamera) {
                if ((now - lastScanTime) < ANY_CODE_COOLDOWN_MS) return;
                if (dedupeKey === lastScannedEan && (now - lastScanTime) < SAME_CODE_COOLDOWN_MS) return;
            }

            lastScanTime = now;
            lastScannedEan = dedupeKey;
            resetCameraInactivityTimer();

            const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
            if (currentMode === 'IN' || (camOverlayOpen && buyCameraPurpose === 'CODE')) {
                playBeep('IN');
                setBuyScanActive(false);

                if (scannedExpiry) {
                    setDateInputValue('buy-exp-input', scannedExpiry);
                }

                if (scannedCode) {
                    lookupPurchaseCode(scannedCode);
                    showToast(
                        scannedExpiry
                            ? `✅ Kód ${scannedCode} + spotreba ${formatShortDateSk(scannedExpiry)}`
                            : `✅ Kód načítaný: ${scannedCode}`
                    );
                } else {
                    showToast(`✅ Spotreba z 2D kódu: ${formatShortDateSk(scannedExpiry)}`);
                }

                if (fromCamera) {
                    await closeBuyCameraOverlay();
                }
                return;
            }

            if (!scannedCode) return;
            const activeMatches = findBatchesByEan(scannedCode, true);

            if (activeMatches.length === 0) {
                playBeep('ERR');
                document.body.classList.add('flash-error');
                setTimeout(() => document.body.classList.remove('flash-error'), 400);
                updateStatus('⛔ Položka má 0 ks!', 'Prepnite na zelený NÁKUP pre vklad dnu', true);
                return;
            }

            playBeep('OUT');
            const firstItem = inventory[activeMatches[0]];
            const localMatch = findLocalName(scannedCode);
            const displayTitle = (firstItem && firstItem.name) || (localMatch && localMatch.name) || scannedCode;
            openBatchSelectModal(activeMatches, displayTitle);
        }

        function setBuyScanActive(active) {
            buyScanActive = !!active;
            updateLaserLineVisibility();
        }

        async function confirmOverlayManualInput() {
            unlockAudio();
            const inp = document.getElementById('camera-overlay-manual-input');
            if (!inp) return;

            if (buyCameraPurpose === 'CLOUD_QR') {
                const rawVal = inp.value.trim();
                if (!rawVal) return;
                await handleCloudQrDecoded(rawVal, false);
                return;
            }

            if (buyCameraPurpose === 'CODE') {
                const rawVal = inp.value;
                const parsed = parseScannedBarcode(rawVal);

                if (parsed.expiry) {
                    setDateInputValue('buy-exp-input', parsed.expiry);
                }

                if (parsed.ean) {
                    document.getElementById('buy-code-input').value = parsed.ean;
                    lookupPurchaseCode(parsed.ean);
                    showToast(
                        parsed.expiry
                            ? `✅ Kód ${parsed.ean} + spotreba ${formatShortDateSk(parsed.expiry)}`
                            : `✅ Kód zadaný: ${parsed.ean}`
                    );
                    playBeep('IN');
                    await closeBuyCameraOverlay(false);
                } else {
                    document.getElementById('buy-code-input').value = '';
                    lookupPurchaseCode('');
                    if (parsed.isGs1 && parsed.expiry) {
                        showToast(`✅ Spotreba z 2D kódu: ${formatShortDateSk(parsed.expiry)}`);
                    } else {
                        showToast('ℹ️ Pokračujete bez kódu – zadajte NÁZOV');
                    }
                    playBeep('IN');
                    await closeBuyCameraOverlay(true);
                }
            } else if (buyCameraPurpose === 'NAME') {
                const nameVal = inp.value.trim();
                const targetNameId = cameraTargetModal === 'EDIT' ? 'edit-name-input' : 'buy-name-input';
                document.getElementById(targetNameId).value = nameVal;
                if (cameraTargetModal === 'BUY') {
                    purchaseNameManuallyEdited = nameVal !== '';
                    renderPurchaseSuggestions();
                }
                if (nameVal) {
                    showToast(`✅ Názov zadaný: ${nameVal}`);
                }
                playBeep('IN');
                await closeBuyCameraOverlay(false);
            } else if (buyCameraPurpose === 'EXP') {
                const expVal = inp.value;
                const targetExpId = cameraTargetModal === 'EDIT' ? 'edit-exp-input' : 'buy-exp-input';
                setDateInputValue(targetExpId, expVal);
                if (expVal) {
                    showToast(`✅ Spotreba zadaná: ${formatShortDateSk(expVal)}`);
                }
                playBeep('IN');
                await closeBuyCameraOverlay(false);
            }
        }

        function renderBuyCameraOverlayUi() {
            const headerEl = document.getElementById('camera-overlay-header');
            const dividerEl = document.getElementById('camera-overlay-divider');
            const manualRowEl = document.getElementById('camera-overlay-manual-row');
            const actionsEl = document.getElementById('camera-overlay-actions');
            const modalContentEl = document.querySelector('#camera-overlay-modal .modal-content');
            if (!headerEl || !manualRowEl || !actionsEl || !modalContentEl) return;

            manualRowEl.innerHTML = '';
            manualRowEl.className = 'overlay-manual-row';
            headerEl.style.fontSize = '';
            if (dividerEl) {
                dividerEl.style.display = buyCameraPurpose === 'CLOUD_QR' ? 'none' : 'flex';
            }

            const inp = document.createElement('input');
            inp.id = 'camera-overlay-manual-input';
            inp.onkeydown = (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    confirmOverlayManualInput();
                }
            };

            const okBtn = document.createElement('button');
            okBtn.type = 'button';
            okBtn.innerText = 'OK';
            okBtn.onclick = confirmOverlayManualInput;

            if (buyCameraPurpose === 'CLOUD_QR') {
                modalContentEl.style.borderColor = '#0f766e';
                headerEl.className = 'scanner-mode-header mode-mgmt';
                headerEl.style.background = '';
                headerEl.style.color = '';
                headerEl.innerText = '📷 Načítať Cloud nastavenia z QR kódu';

                inp.type = 'text';
                inp.placeholder = 'Alebo vložte zašifrovaný textový kód...';
                inp.setAttribute('autocomplete', 'off');
                inp.setAttribute('autocorrect', 'off');
                inp.setAttribute('spellcheck', 'false');
                inp.setAttribute('data-lpignore', 'true');
                inp.setAttribute('data-form-type', 'other');

                manualRowEl.appendChild(inp);
                manualRowEl.appendChild(okBtn);

                actionsEl.innerHTML = `
                    <button type="button" style="background:#3f3f46; color:#ffffff;" onclick="closeBuyCameraOverlay(false)">${BACK_ARROW_SVG}<span>Späť</span></button>
                    <button type="button" style="background:#0f766e; color:#ffffff;" onclick="document.getElementById('cloud-qr-file-input').click()">🖼 Nahrať QR</button>
                `;
            } else if (buyCameraPurpose === 'CODE') {
                modalContentEl.style.borderColor = '#4c1d95';
                headerEl.className = 'scanner-mode-header mode-in';
                headerEl.style.background = '#4c1d95';
                headerEl.style.color = '#ffffff';
                headerEl.style.fontSize = 'clamp(0.86rem, 3.8vw, 0.96rem)';
                headerEl.innerHTML = `${BARCODE_SVG_ICON} <span>Naskenujte KÓD (EAN, Datamatrix)</span>`;

                inp.type = 'text';
                inp.name = 'non-password-barcode-field';
                inp.placeholder = 'Číslo pod EAN napíšte / odfoťte';
                inp.style.fontSize = '0.88rem';
                inp.setAttribute('inputmode', 'numeric');
                inp.setAttribute('autocomplete', 'off');
                inp.setAttribute('autocorrect', 'off');
                inp.setAttribute('autocapitalize', 'off');
                inp.setAttribute('spellcheck', 'false');
                inp.setAttribute('data-lpignore', 'true');
                inp.setAttribute('data-form-type', 'other');

                okBtn.innerHTML = CAMERA_SVG_ICON;
                okBtn.style.cssText = 'background:#4c1d95; color:#ffffff; width:52px; min-width:52px; height:46px; display:inline-flex; align-items:center; justify-content:center;';
                okBtn.title = 'Odfotiť číslo čiarového kódu';
                okBtn.onclick = () => captureDigitsToInput('camera-overlay-manual-input');

                manualRowEl.appendChild(inp);
                manualRowEl.appendChild(okBtn);

                actionsEl.innerHTML = `
                    <button type="button" style="background:#3f3f46; color:#ffffff;" onclick="closeBuyCameraOverlay(false)">${BACK_ARROW_SVG}<span>Späť</span></button>
                    <button type="button" style="background:#4c1d95; color:#ffffff;" onclick="confirmOverlayManualInput()">${CHECK_SVG_ICON}<span>Pokračovať</span></button>
                `;
            } else if (buyCameraPurpose === 'NAME') {
                modalContentEl.style.borderColor = '#3b82f6';
                headerEl.className = 'scanner-mode-header mode-ai-name';
                headerEl.style.background = '';
                headerEl.style.color = '';
                headerEl.innerHTML = `${CAMERA_SVG_ICON} <span>Odfoťte NÁZOV produktu</span>`;

                const targetNameId = cameraTargetModal === 'EDIT' ? 'edit-name-input' : 'buy-name-input';
                inp.type = 'text';
                inp.placeholder = 'NÁZOV napíšte...';
                inp.value = document.getElementById(targetNameId)?.value || '';
                inp.setAttribute('autocomplete', 'off');
                inp.setAttribute('autocorrect', 'off');
                inp.setAttribute('spellcheck', 'false');
                inp.setAttribute('data-lpignore', 'true');
                inp.setAttribute('data-form-type', 'other');

                manualRowEl.appendChild(inp);

                actionsEl.innerHTML = `
                    <button type="button" style="background:#3f3f46; color:#ffffff;" onclick="closeBuyCameraOverlay(false)">${BACK_ARROW_SVG}<span>Späť</span></button>
                    <button type="button" style="background:#2563eb; color:#ffffff;" onclick="confirmOverlayManualInput()">${CHECK_SVG_ICON}<span>Pokračovať</span></button>
                `;
            } else {
                modalContentEl.style.borderColor = '#92400e';
                headerEl.className = 'scanner-mode-header mode-ai-exp';
                headerEl.style.background = '#78350f';
                headerEl.style.color = '#ffffff';
                headerEl.innerHTML = `${CAMERA_SVG_ICON} <span>Odfoťte dátum SPOTREBY</span>`;

                const targetExpId = cameraTargetModal === 'EDIT' ? 'edit-exp-input' : 'buy-exp-input';
                inp.type = 'date';
                inp.value = document.getElementById(targetExpId)?.value || '';
                inp.oninput = () => syncDatePlaceholder(inp);
                inp.onchange = () => syncDatePlaceholder(inp);

                const wrap = document.createElement('div');
                wrap.className = 'date-placeholder-wrap';
                const placeholderSpan = document.createElement('span');
                placeholderSpan.className = 'date-placeholder-text';
                placeholderSpan.innerText = 'Dátum SPOTREBY zadajte...';
                const iconSpan = document.createElement('span');
                iconSpan.className = 'date-field-icon';
                iconSpan.innerHTML = CALENDAR_SVG_ICON;

                wrap.appendChild(inp);
                wrap.appendChild(placeholderSpan);
                wrap.appendChild(iconSpan);
                manualRowEl.appendChild(wrap);
                syncDatePlaceholder(inp);

                actionsEl.innerHTML = `
                    <button type="button" style="background:#3f3f46; color:#ffffff;" onclick="closeBuyCameraOverlay(false)">${BACK_ARROW_SVG}<span>Späť</span></button>
                    <button type="button" style="background:#78350f; color:#ffffff;" onclick="confirmOverlayManualInput()">${CHECK_SVG_ICON}<span>Pokračovať</span></button>
                `;
            }
        }

        async function openCameraOverlay(purpose = 'CODE', targetModal = 'BUY') {
            unlockAudio();
            cameraTargetModal = (targetModal === 'EDIT' || targetModal === 'CLOUD') ? targetModal : 'BUY';
            buyCameraPurpose = (purpose === 'NAME' || purpose === 'EXP' || purpose === 'CLOUD_QR') ? purpose : 'CODE';

            if (buyCameraPurpose === 'CODE' || buyCameraPurpose === 'CLOUD_QR') {
                lastScannedEan = null;
                lastScanTime = 0;
                setBuyScanActive(buyCameraPurpose === 'CODE');
            } else {
                setBuyScanActive(false);
            }

            renderBuyCameraOverlayUi();
            await attachCameraBlockTo('camera-overlay-slot');
            document.getElementById('camera-overlay-modal').style.display = 'flex';
            scrollModalToTop('camera-overlay-modal');
            updateLaserLineVisibility();

            if (!isCameraRunning) {
                if (cameras.length > 0) {
                    await startSelectedCamera();
                } else {
                    await initCameras();
                }
            } else {
                resetCameraInactivityTimer();
            }

            if (buyCameraPurpose === 'CLOUD_QR') {
                updateStatus('📷 Skenovanie QR kódu Cloudu', 'Namierte kameru na QR kód z druhého zariadenia');
            } else if (buyCameraPurpose === 'CODE') {
                updateStatus('📷 Skenovanie EAN / DataMatrix aktívne', 'Namierte kameru na čiarový alebo 2D kód');
            } else if (buyCameraPurpose === 'NAME') {
                if (!(cloudConfig.geminiKey || '').trim()) {
                    updateStatus('⚠️ Chýba Gemini API kľúč', 'Zadajte ho v • SPRÁVA → ☁️ Cloud');
                } else {
                    updateStatus('🏷️ Namierte na názov produktu', 'Ťuknite na obraz kamery pre odfotenie názvu');
                }
            } else {
                if (!(cloudConfig.geminiKey || '').trim()) {
                    updateStatus('⚠️ Chýba Gemini API kľúč', 'Zadajte ho v • SPRÁVA → ☁️ Cloud');
                } else {
                    updateStatus('📅 Namierte na dátum spotreby', 'Ťuknite na obraz kamery pre odfotenie spotreby');
                }
            }
        }

        async function closeBuyCameraOverlay(focusManual = false) {
            blurActiveElement();
            setBuyScanActive(false);
            await stopCamera(true);
            const camOverlay = document.getElementById('camera-overlay-modal');
            if (camOverlay) {
                camOverlay.style.display = 'none';
                camOverlay.classList.remove('qr-square-mode');
            }
            updateLaserLineVisibility();
            if (focusManual && cameraTargetModal === 'BUY') {
                const nameInp = document.getElementById('buy-name-input');
                if (nameInp) {
                    setTimeout(() => nameInp.focus(), 50);
                }
            }
        }

        function resetPurchaseForm() {
            purchaseSessionId++;
            purchaseEan = null;
            purchaseRawEan = null;
            purchaseNameManuallyEdited = false;
            purchaseDbRows = [];
            activeShoppingItemId = null;

            document.getElementById('buy-code-input').value = '';
            document.getElementById('buy-name-input').value = '';
            setDateInputValue('buy-exp-input', '');
            document.getElementById('buy-qty-input').value = '1';
            document.getElementById('buy-added-date-input').value = formatLocalDate(new Date());
            document.getElementById('buy-after-open-input').value = '';
            setDateInputValue('buy-opened-date-input', '');
            document.getElementById('buy-opened-check').checked = false;
            setBuyDbStatusText('Zdroje');
            document.getElementById('buy-current-status').innerHTML = `🆕 <strong>Nová položka</strong> • 🏷️ Nové poradie bude <strong>#${nextItemNumber}</strong>`;
            renderPurchaseSuggestions();
        }

        async function openPurchaseModal(autoOpenCamera = true) {
            unlockAudio();
            document.getElementById('scanner-modal').style.display = 'none';
            setMode('IN');
            resetPurchaseForm();
            document.getElementById('buy-modal').style.display = 'flex';
            scrollModalToTop('buy-modal');
            if (autoOpenCamera) {
                await openCameraOverlay('CODE', 'BUY');
            }
        }

        function manualBuyCodeLookup() {
            unlockAudio();
            const rawVal = document.getElementById('buy-code-input').value;
            const parsed = parseScannedBarcode(rawVal);

            if (parsed.expiry) {
                setDateInputValue('buy-exp-input', parsed.expiry);
            }

            if (parsed.ean) {
                lookupPurchaseCode(parsed.ean);
            } else if (parsed.isGs1 && parsed.expiry) {
                document.getElementById('buy-code-input').value = '';
                showToast(`✅ Spotreba z 2D kódu: ${formatShortDateSk(parsed.expiry)}`);
            } else {
                lookupPurchaseCode('');
            }
        }

        function lookupPurchaseCode(rawCode) {
            const scannedCode = normalizeCode(rawCode);
            purchaseSessionId++;
            const sessionId = purchaseSessionId;

            if (!scannedCode) {
                purchaseRawEan = null;
                purchaseEan = null;
                purchaseDbRows = [];
                document.getElementById('buy-code-input').value = '';
                setBuyDbStatusText('Zdroje');
                document.getElementById('buy-current-status').innerHTML = `🆕 <strong>Nová položka (bez kódu)</strong> • 🏷️ Nové poradie bude <strong>#${nextItemNumber}</strong>`;
                renderPurchaseSuggestions();
                return;
            }

            const existingBatches = findBatchesByEan(scannedCode, false);
            const activeBatches = existingBatches.filter(k => (Number(inventory[k].qty) || 0) > 0);
            const totalActiveQty = activeBatches.reduce((sum, k) => sum + (Number(inventory[k].qty) || 0), 0);

            purchaseRawEan = scannedCode;
            purchaseEan = scannedCode;
            document.getElementById('buy-code-input').value = scannedCode;

            const statusEl = document.getElementById('buy-current-status');
            if (totalActiveQty > 0) {
                const batchWord = activeBatches.length === 1 ? 'poradie' : (activeBatches.length < 5 ? 'poradia' : 'poradí');
                statusEl.innerHTML = `📦 V zásobárni: <strong>${totalActiveQty} ks</strong> (${activeBatches.length} ${batchWord}) • 🏷️ Nové poradie <strong>#${nextItemNumber}</strong>`;
            } else {
                statusEl.innerHTML = `🆕 <strong>Nová položka</strong> • 🏷️ Nové poradie <strong>#${nextItemNumber}</strong>`;
            }

            const localMatch = findLocalName(scannedCode);
            purchaseDbRows = [
                {
                    id: 'local',
                    label: '💾 Lokálna pamäť (Inventár / Katalóg)',
                    status: localMatch ? 'found' : 'not_found',
                    name: localMatch ? localMatch.name : ''
                },
                { id: 'off', label: '🍎 OpenFoodFacts', status: 'searching', name: '' },
                { id: 'obf', label: '💄 OpenBeautyFacts', status: 'searching', name: '' },
                { id: 'opf', label: '📦 OpenProductsFacts', status: 'searching', name: '' },
                { id: 'fda', label: '💊 Lieky (OpenFDA / Med)', status: 'searching', name: '' }
            ];

            const nameInput = document.getElementById('buy-name-input');
            if (nameInput.value.trim() === '') {
                purchaseNameManuallyEdited = false;
            }
            if (!purchaseNameManuallyEdited) {
                nameInput.value = localMatch ? localMatch.name : '';
            }

            const afterOpenInput = document.getElementById('buy-after-open-input');
            if (afterOpenInput && afterOpenInput.value.trim() === '') {
                for (const k of existingBatches) {
                    const d = getStoredAfterOpenDays(inventory[k]);
                    if (d !== '') {
                        afterOpenInput.value = d;
                        break;
                    }
                }
            }

            setBuyDbStatusText('Zdroje ⏳');
            renderPurchaseSuggestions();
            fetchPurchaseDatabaseNames(scannedCode, sessionId);
        }

        function openSourcesModal() {
            renderPurchaseSuggestions();
            document.getElementById('sources-modal').style.display = 'flex';
            scrollModalToTop('sources-modal');
        }

        function closeSourcesModal() {
            document.getElementById('sources-modal').style.display = 'none';
        }

        async function askGeminiVision(videoEl, cropWPercent, cropHPercent, maxWidth, promptText, statusTarget) {
            const reportStatus = (msg) => {
                if (typeof statusTarget === 'function') {
                    statusTarget(msg);
                } else if (statusTarget) {
                    statusTarget.innerText = msg;
                }
            };

            const geminiKey = (cloudConfig.geminiKey || '').trim();
            if (!geminiKey) {
                reportStatus('⚠️ Najprv zadajte Gemini API kľúč v nastavení ☁️ Cloud');
                return null;
            }

            if (!videoEl || !videoEl.videoWidth || !videoEl.videoHeight) {
                reportStatus('⏳ Kamera sa ešte inicializuje, skúste o sekundu...');
                return null;
            }

            const vw = videoEl.videoWidth;
            const vh = videoEl.videoHeight;
            const cropW = Math.floor(vw * cropWPercent);
            const cropH = Math.floor(vh * cropHPercent);
            const cropX = Math.floor((vw - cropW) / 2);
            const cropY = Math.floor((vh - cropH) / 2);

            const targetW = Math.min(maxWidth, cropW);
            const targetH = Math.max(1, Math.round(cropH * (targetW / cropW)));

            const canvas = document.getElementById('ocr-canvas');
            canvas.width = targetW;
            canvas.height = targetH;
            const ctx = canvas.getContext('2d');
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, targetW, targetH);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(videoEl, cropX, cropY, cropW, cropH, 0, 0, targetW, targetH);

            const base64Image = canvas.toDataURL('image/jpeg', 0.85).split(',')[1];

            try {
                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(geminiKey)}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{
                            parts: [
                                { text: promptText },
                                {
                                    inline_data: {
                                        mime_type: 'image/jpeg',
                                        data: base64Image
                                    }
                                }
                            ]
                        }]
                    })
                });

                const data = await response.json().catch(() => ({}));

                if (!response.ok) {
                    const errMsg = data?.error?.message || `HTTP ${response.status}`;
                    if (response.status === 400 || response.status === 403) {
                        reportStatus(`⚠️ Neplatný Gemini API kľúč alebo prístup (${errMsg})`);
                    } else if (response.status === 429) {
                        reportStatus('⚠️ Prekročený limit Gemini API (skúste znova o chvíľu)');
                    } else {
                        reportStatus(`⚠️ Chyba Gemini API: ${errMsg}`);
                    }
                    return null;
                }

                return (data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
            } catch (err) {
                reportStatus(`⚠️ Chyba spojenia s Gemini API: ${err.message || 'Skontrolujte internet'}`);
                return null;
            }
        }

        async function captureDigitsToInput(targetInputId) {
            if (isAiCaptureInProgress) return;
            unlockAudio();
            if (!(cloudConfig.geminiKey || '').trim()) {
                updateStatus('⚠️ Chýba Gemini API kľúč', 'Zadajte ho v • SPRÁVA → ☁️ Cloud');
                showToast('⚠️ Najprv zadajte Gemini API kľúč v nastavení ☁️ Cloud');
                return;
            }
            if (!isCameraRunning) {
                updateStatus('📷 Zapínam kameru...', 'Namierte na číslice pod kódom a ťuknite znova na 📷');
                if (cameras.length > 0) {
                    await startSelectedCamera();
                } else {
                    await initCameras();
                }
                return;
            }
            isAiCaptureInProgress = true;
            try {
                const video = document.querySelector('#reader video');
                resetCameraInactivityTimer();
                updateStatus('⏳ AI číta číslice čiarového kódu...', 'Spracúvam snímok z aktívnej kamery');
                const promptText = "Prečítaj všetky číslice čiarového kódu (EAN-13, EAN-8, UPC-A alebo GTIN, zvyčajne 8 až 14 číslic) vytlačené priamo pod zvislými čiarami kódu na tomto obale. Odpovedz VÝHRADNE samotnými číslicami bez medzier, bez pomlčiek a bez akéhokoľvek ďalšieho textu. Ak číslice pod čiarovým kódom nie sú čitateľné, odpovedz slovom NONE.";
                const rawReply = await askGeminiVision(video, 0.90, 0.65, 900, promptText, (errMsg) => {
                    updateStatus(errMsg, 'Skontrolujte Gemini API kľúč v ☁️ Cloud');
                });
                if (rawReply === null) return;
                const digits = (rawReply || '').replace(/\D/g, '');
                if (!digits || digits.length < 7) {
                    updateStatus('❌ Číslo kódu nie je čitateľné', 'Priblížte číslice pod čiarovým kódom a skúste znova');
                    return;
                }
                const targetEl = document.getElementById(targetInputId);
                if (targetEl) targetEl.value = digits;
                playBeep('SNAP');
                showToast('✅ Číslo kódu zapísané: ' + digits);
                updateStatus('✅ Číslo zapísané do poľa', 'Skontrolujte ho a stlačte Pokračovať');
            } finally {
                isAiCaptureInProgress = false;
            }
        }

        async function captureNameToInput(targetInputId) {
            if (isAiCaptureInProgress) return;
            unlockAudio();
            if (!(cloudConfig.geminiKey || '').trim()) {
                updateStatus('⚠️ Chýba Gemini API kľúč', 'Zadajte ho v • SPRÁVA → ☁️ Cloud');
                showToast('⚠️ Najprv zadajte Gemini API kľúč v nastavení ☁️ Cloud');
                return;
            }
            if (!isCameraRunning) {
                updateStatus('📷 Zapínam kameru...', 'Namierte na názov a ťuknite znova na 📷');
                if (cameras.length > 0) {
                    await startSelectedCamera();
                } else {
                    await initCameras();
                }
                return;
            }
            isAiCaptureInProgress = true;
            try {
                const video = document.querySelector('#reader video');
                resetCameraInactivityTimer();
                updateStatus('⏳ AI číta názov produktu...', 'Spracúvam snímok z aktívnej kamery');
                const promptText = "Prečítaj hlavný obchodný názov produktu (prípadne lieku vrátane sily/gramáže, napr. Paralen 500 mg alebo Mlieko trvanlivé 1,5%) z tohto obalu. Odpovedz VÝHRADNE čistým názvom produktu v slovenčine bez úvodzoviek, bez vysvetľovania a bez ďalších viet. Ak názov nie je čitateľný, odpovedz slovom NONE.";
                const rawReply = await askGeminiVision(video, 0.94, 0.88, 1024, promptText, (errMsg) => {
                    updateStatus(errMsg, 'Skontrolujte Gemini API kľúč v ☁️ Cloud');
                });
                if (rawReply === null) return;
                const cleanName = rawReply.replace(/^["'„“‚‘`]+|["'„“‚‘`]+$/g, '').trim();
                if (!cleanName || cleanName.toUpperCase() === 'NONE') {
                    updateStatus('❌ Názov nie je čitateľný', 'Namierte lepšie na prednú stranu obalu a skúste znova');
                    return;
                }
                const targetEl = document.getElementById(targetInputId);
                if (targetEl) targetEl.value = cleanName;
                playBeep('SNAP');
                showToast('✅ Názov zapísaný: ' + cleanName);
                updateStatus('✅ Názov zapísaný do poľa', 'Skontrolujte ho a stlačte Pokračovať');
            } finally {
                isAiCaptureInProgress = false;
            }
        }

        async function captureBuyNameFromOverlay() {
            if (isAiCaptureInProgress) return;
            unlockAudio();
            if (!(cloudConfig.geminiKey || '').trim()) {
                updateStatus('⚠️ Chýba Gemini API kľúč', 'Zadajte ho v • SPRÁVA → ☁️ Cloud');
                showToast('⚠️ Najprv zadajte Gemini API kľúč v nastavení ☁️ Cloud');
                return;
            }

            if (!isCameraRunning) {
                updateStatus('📷 Zapínam kameru...', 'Namierte na názov a ťuknite na obraz');
                if (cameras.length > 0) {
                    await startSelectedCamera();
                } else {
                    await initCameras();
                }
                return;
            }

            const capturedSessionId = purchaseSessionId;
            const capturedTargetModal = cameraTargetModal;
            isAiCaptureInProgress = true;
            try {
                const video = document.querySelector('#reader video');
                resetCameraInactivityTimer();
                updateStatus('⏳ AI číta názov produktu...', 'Spracúvam snímok z aktívnej kamery');

                const promptText = "Prečítaj hlavný obchodný názov produktu (prípadne lieku vrátane sily/gramáže, napr. Paralen 500 mg alebo Mlieko trvanlivé 1,5%) z tohto obalu. Odpovedz VÝHRADNE čistým názvom produktu v slovenčine bez úvodzoviek, bez vysvetľovania a bez ďalších viet. Ak názov nie je čitateľný, odpovedz slovom NONE.";
                const rawReply = await askGeminiVision(video, 0.94, 0.88, 1024, promptText, (errMsg) => {
                    updateStatus(errMsg, 'Skontrolujte Gemini API kľúč v ☁️ Cloud');
                });

                const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
                if (!camOverlayOpen || cameraTargetModal !== capturedTargetModal || buyCameraPurpose !== 'NAME') return;
                if (capturedTargetModal === 'BUY' && capturedSessionId !== purchaseSessionId) return;

                if (rawReply === null) return;

                const cleanName = rawReply.replace(/^["'„“‚‘`]+|["'„“‚‘`]+$/g, '').trim();
                if (!cleanName || cleanName.toUpperCase() === 'NONE') {
                    updateStatus('❌ Názov nie je čitateľný', 'Namierte lepšie na prednú stranu obalu a skúste znova');
                    return;
                }

                const targetNameId = capturedTargetModal === 'EDIT' ? 'edit-name-input' : 'buy-name-input';
                document.getElementById(targetNameId).value = cleanName;
                if (capturedTargetModal === 'BUY') {
                    purchaseNameManuallyEdited = true;
                    renderPurchaseSuggestions();
                }
                playBeep('SNAP');
                showToast(`✅ AI názov: ${cleanName}`);
                await closeBuyCameraOverlay(false);
            } finally {
                isAiCaptureInProgress = false;
            }
        }

        async function captureBuyDateFromOverlay() {
            if (isAiCaptureInProgress) return;
            unlockAudio();
            if (!(cloudConfig.geminiKey || '').trim()) {
                updateStatus('⚠️ Chýba Gemini API kľúč', 'Zadajte ho v • SPRÁVA → ☁️ Cloud');
                showToast('⚠️ Najprv zadajte Gemini API kľúč v nastavení ☁️ Cloud');
                return;
            }

            if (!isCameraRunning) {
                updateStatus('📷 Zapínam kameru...', 'Namierte na dátum a ťuknite na obraz');
                if (cameras.length > 0) {
                    await startSelectedCamera();
                } else {
                    await initCameras();
                }
                return;
            }

            const capturedSessionId = purchaseSessionId;
            const capturedTargetModal = cameraTargetModal;
            isAiCaptureInProgress = true;
            try {
                const video = document.querySelector('#reader video');
                resetCameraInactivityTimer();
                updateStatus('⏳ AI číta dátum spotreby...', 'Spracúvam snímok z aktívnej kamery');

                const promptText = "Prečítaj dátum spotreby (minimálnej trvanlivosti) z tohto obalu. Ak je na obale viac dátumov (napr. dátum výroby a dátum spotreby), vyber vždy najneskorší (budúci) dátum spotreby. Ak je uvedený iba mesiac a rok (napr. 01 2028 alebo 01.2027), doplň posledný deň daného mesiaca (napr. 2028-01-31). Odpovedz VÝHRADNE dátumom vo formáte RRRR-MM-DD (napr. 2027-01-31). Ak dátum na obrázku nie je čitateľný, odpovedz slovom NONE.";
                const rawReply = await askGeminiVision(video, 0.92, 0.78, 900, promptText, (errMsg) => {
                    updateStatus(errMsg, 'Skontrolujte Gemini API kľúč v ☁️ Cloud');
                });

                const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
                if (!camOverlayOpen || cameraTargetModal !== capturedTargetModal || buyCameraPurpose !== 'EXP') return;
                if (capturedTargetModal === 'BUY' && capturedSessionId !== purchaseSessionId) return;

                if (rawReply === null) return;

                if (!rawReply || rawReply.toUpperCase() === 'NONE') {
                    updateStatus('❌ Dátum nie je čitateľný', 'Priblížte dátum spotreby a skúste znova');
                    return;
                }

                const parsed = /^\d{4}-\d{2}-\d{2}$/.test(rawReply) ? rawReply : parseDetectedDate(rawReply);

                if (parsed) {
                    const targetExpId = capturedTargetModal === 'EDIT' ? 'edit-exp-input' : 'buy-exp-input';
                    setDateInputValue(targetExpId, parsed);
                    playBeep('SNAP');
                    showToast(`✅ AI spotreba: ${formatShortDateSk(parsed)}`);
                    await closeBuyCameraOverlay(false);
                } else {
                    updateStatus('❌ Nepodarilo sa rozpoznať dátum', `AI odpoveď: ${rawReply}`);
                }
            } finally {
                isAiCaptureInProgress = false;
            }
        }

        function onBuyNameManualInput() {
            const val = document.getElementById('buy-name-input').value.trim();
            purchaseNameManuallyEdited = val !== '';
            renderPurchaseSuggestions();
        }

        function handlePurchaseRowClick(idx) {
            const row = purchaseDbRows[idx];
            if (!row) return;
            if (row.status === 'searching' || row.status === 'retrying') return;

            if (row.status === 'found' && row.name) {
                purchaseNameManuallyEdited = true;
                document.getElementById('buy-name-input').value = row.name;
                renderPurchaseSuggestions();
                closeSourcesModal();
                return;
            }

            if (row.status === 'not_found') {
                retrySingleDatabase(idx);
            }
        }

        async function querySingleDatabase(dbId, ean) {
            if (dbId === 'local') {
                const match = findLocalName(ean);
                return match ? match.name : '';
            }

            if (dbId === 'fda') {
                try {
                    const url = `https://api.fda.gov/drug/ndc.json?search=openfda.upc:%22${encodeURIComponent(ean)}%22+OR+packaging.package_ndc:%22${encodeURIComponent(ean)}%22&limit=1`;
                    const res = await fetch(url);
                    if (!res.ok) return '';
                    const data = await res.json();
                    if (data && Array.isArray(data.results) && data.results.length > 0) {
                        const drug = data.results[0];
                        const brand = (drug.brand_name || '').trim();
                        const generic = (drug.generic_name || '').trim();
                        if (brand && generic && brand.toLowerCase() !== generic.toLowerCase()) {
                            return `${brand} (${generic})`;
                        }
                        return brand || generic || '';
                    }
                } catch (e) {}
                return '';
            }

            const urlMap = {
                off: `https://world.openfoodfacts.org/api/v0/product/${encodeURIComponent(ean)}.json`,
                obf: `https://world.openbeautyfacts.org/api/v0/product/${encodeURIComponent(ean)}.json`,
                opf: `https://world.openproductsfacts.org/api/v0/product/${encodeURIComponent(ean)}.json`
            };

            const url = urlMap[dbId];
            if (!url) return '';

            try {
                const res = await fetch(url);
                if (!res.ok) return '';
                const data = await res.json();
                if (data && data.status === 1 && data.product) {
                    const rawName = data.product.product_name_sk || data.product.product_name_cs || data.product.product_name || data.product.generic_name || data.product.abbreviated_product_name;
                    if (rawName && rawName.trim()) {
                        let resolved = rawName.trim();
                        const brand = (data.product.brands || '').split(',')[0].trim();
                        if (brand && !resolved.toLowerCase().includes(brand.toLowerCase())) {
                            resolved = `${brand} ${resolved}`;
                        }
                        return resolved;
                    }
                }
            } catch (e) {}
            return '';
        }

        async function retrySingleDatabase(idx) {
            const row = purchaseDbRows[idx];
            if (!row || !purchaseRawEan) return;
            const sessionId = purchaseSessionId;
            const variants = getCodeVariants(purchaseRawEan);

            row.status = 'retrying';
            row.name = '';
            setBuyDbStatusText('Zdroje ⏳');
            renderPurchaseSuggestions();

            let resolved = '';
            for (const variant of variants) {
                resolved = await querySingleDatabase(row.id, variant);
                if (sessionId !== purchaseSessionId) return;
                if (resolved) break;
            }

            if (sessionId !== purchaseSessionId) return;

            if (resolved) {
                row.status = 'found';
                row.name = resolved;
                const nameInput = document.getElementById('buy-name-input');
                if (nameInput && !purchaseNameManuallyEdited && nameInput.value.trim() === '') {
                    nameInput.value = resolved;
                }
            } else {
                row.status = 'not_found';
                row.name = '';
            }

            updateBuyDbSummary();
            renderPurchaseSuggestions();
        }

        function updateBuyDbSummary() {
            const btn = document.getElementById('buy-db-status');
            if (!btn) return;
            if (!purchaseDbRows.length) {
                setBuyDbStatusText('Zdroje');
                return;
            }
            const stillSearching = purchaseDbRows.some(r => r.status === 'searching' || r.status === 'retrying');
            if (stillSearching) {
                setBuyDbStatusText('Zdroje ⏳');
                return;
            }

            const foundCount = purchaseDbRows.filter(r => r.status === 'found').length;
            const totalSources = purchaseDbRows.length;
            setBuyDbStatusText(`Zdroje ${foundCount}/${totalSources}`);
        }

        function renderPurchaseSuggestions() {
            const listEl = document.getElementById('buy-suggestions-list');
            const currentVal = document.getElementById('buy-name-input').value.trim();
            listEl.innerHTML = '';

            if (!purchaseDbRows.length) {
                listEl.innerHTML = `<div style="font-size:0.84rem; color:var(--text-muted); text-align:center; padding:12px;">Najprv naskenujte alebo zadajte kód produktu.</div>`;
                return;
            }

            purchaseDbRows.forEach((row, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';

                let statusClass = row.status === 'not_found' ? 'not-found' : row.status;
                if (row.status === 'found' && currentVal === row.name) {
                    statusClass += ' selected';
                }
                btn.className = `name-suggestion-btn ${statusClass}`;
                btn.disabled = (row.status === 'searching' || row.status === 'retrying');
                btn.onclick = () => handlePurchaseRowClick(idx);

                const srcSpan = document.createElement('span');
                srcSpan.className = 'name-suggestion-src';
                srcSpan.innerText = row.label;

                const valSpan = document.createElement('span');
                valSpan.className = 'name-suggestion-val';
                if (row.status === 'searching') {
                    valSpan.innerText = '⏳ Hľadám...';
                } else if (row.status === 'retrying') {
                    valSpan.innerText = '⏳ Znova hľadám...';
                } else if (row.status === 'found') {
                    valSpan.innerText = row.name;
                } else {
                    valSpan.innerText = '❌ Nenájdené (ťuknite pre zopakovanie)';
                }

                btn.appendChild(srcSpan);
                btn.appendChild(valSpan);
                listEl.appendChild(btn);
            });
        }

        async function fetchPurchaseDatabaseNames(ean, sessionId) {
            const onlineIds = ['off', 'obf', 'opf', 'fda'];
            const variants = getCodeVariants(ean);

            await Promise.allSettled(onlineIds.map(async (dbId) => {
                const row = purchaseDbRows.find(r => r.id === dbId);
                if (!row) return;

                let resolved = '';
                for (const variant of variants) {
                    resolved = await querySingleDatabase(dbId, variant);
                    if (sessionId !== purchaseSessionId) return;
                    if (resolved) break;
                }

                if (sessionId !== purchaseSessionId) return;

                if (resolved) {
                    row.status = 'found';
                    row.name = resolved;

                    const nameInput = document.getElementById('buy-name-input');
                    if (nameInput && !purchaseNameManuallyEdited && nameInput.value.trim() === '') {
                        nameInput.value = resolved;
                    }
                } else {
                    row.status = 'not_found';
                    row.name = '';
                }

                if (sessionId === purchaseSessionId) {
                    renderPurchaseSuggestions();
                }
            }));

            if (sessionId !== purchaseSessionId) return;
            updateBuyDbSummary();
        }

        async function closePurchaseModal() {
            blurActiveElement();
            window.scrollTo(0, 0);
            closeSourcesModal();
            setBuyScanActive(false);
            await stopCamera(true);
            const camOverlay = document.getElementById('camera-overlay-modal');
            if (camOverlay) {
                camOverlay.style.display = 'none';
                camOverlay.classList.remove('qr-square-mode');
            }
            updateLaserLineVisibility();
            document.getElementById('buy-modal').style.display = 'none';
            purchaseEan = null;
            purchaseRawEan = null;
            activeShoppingItemId = null;
            purchaseSessionId++;
            lastScanTime = Date.now();
        }

        async function confirmPurchaseModal() {
            const codeInput = normalizeCode(document.getElementById('buy-code-input').value);
            const rawName = document.getElementById('buy-name-input').value.trim();

            if (!codeInput && !rawName) {
                playBeep('ERR');
                showToast('⚠️ Zadajte aspoň KÓD alebo NÁZOV produktu');
                return;
            }

            const cameFromShopping = !!activeShoppingItemId;
            const qtyDelta = Math.max(1, parseInt(document.getElementById('buy-qty-input').value, 10) || 1);
            const newExp = document.getElementById('buy-exp-input').value;
            const addedDate = document.getElementById('buy-added-date-input').value;
            const afterOpenDays = parseAfterOpenDays(document.getElementById('buy-after-open-input').value);
            const isOpened = document.getElementById('buy-opened-check').checked;
            const openedDate = document.getElementById('buy-opened-date-input').value;

            let storageCode = '';
            let finalName = '';

            if (codeInput) {
                storageCode = codeInput;
                finalName = rawName || `Produkt (${codeInput})`;
            } else if (rawName) {
                const slug = rawName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '_');
                storageCode = `BEZ-EAN-${slug || ('POLOZKA_' + nextItemNumber)}`;
                finalName = rawName;
            } else {
                storageCode = `BEZ-EAN-POLOZKA_${nextItemNumber}`;
                finalName = `Položka #${nextItemNumber}`;
            }

            const batchKey = createNewBatchRecord(storageCode, finalName, qtyDelta, newExp, afterOpenDays, isOpened, openedDate, addedDate);
            const createdItem = inventory[batchKey];

            if (codeInput && rawName && !isPlaceholderName(rawName, codeInput)) {
                saveToCatalog(codeInput, rawName);
                if (purchaseRawEan && purchaseRawEan !== codeInput) {
                    saveToCatalog(purchaseRawEan, rawName);
                }
                saveCatalogLocal();
            }

            const cleanFinalNameLower = finalName.trim().toLowerCase();
            const codeVariants = codeInput ? getCodeVariants(codeInput) : [];
            const prevShopLen = shoppingList.length;
            shoppingList = shoppingList.filter(it => {
                if (activeShoppingItemId && it.id === activeShoppingItemId) return false;
                if (codeVariants.length && it.ean && codeVariants.includes(it.ean)) return false;
                if (it.name && it.name.trim().toLowerCase() === cleanFinalNameLower) return false;
                return true;
            });
            if (shoppingList.length !== prevShopLen) {
                saveShoppingLocal();
                updateShoppingButton();
            }
            activeShoppingItemId = null;

            lastScannedCode = batchKey;
            lastScannedEan = null;
            lastScanTime = 0;

            playBeep('IN');
            const msg = `✅ +${qtyDelta} ks: ${finalName} (#${createdItem.itemNumber})`;
            showToast(msg);
            updateLastScannedBar(msg, '#22c55e');
            highlightAndSaveItem(batchKey);

            if (cameFromShopping) {
                await closePurchaseModal();
                openShoppingModal();
                return;
            }

            resetPurchaseForm();
            await openCameraOverlay('CODE', 'BUY');
        }

        function manualScan() {
            unlockAudio();
            const inp = document.getElementById('manual-ean');
            const parsed = parseScannedBarcode(inp.value);
            if (parsed.ean) {
                processScannedResult(parsed, false);
                inp.value = '';
            }
        }

        function manualNoEan() {
            unlockAudio();
            const inp = document.getElementById('manual-no-ean');
            const val = inp.value.trim();
            inp.value = '';

            if (!val) return;

            const query = val.toLowerCase();
            const activeKeys = Object.keys(inventory).filter(k => (Number(inventory[k].qty) || 0) > 0);

            let matches = activeKeys.filter(k => (inventory[k].name || '').trim().toLowerCase() === query);
            if (matches.length === 0) {
                matches = activeKeys.filter(k => {
                    const item = inventory[k];
                    const nameMatch = (item.name || '').toLowerCase().includes(query);
                    const numTag = item.itemNumber ? `#${item.itemNumber}` : '';
                    const numMatch = numTag && numTag.toLowerCase() === query;
                    return nameMatch || numMatch;
                });
            }

            if (matches.length === 0) {
                playBeep('ERR');
                updateStatus('❌ Produkt s týmto názvom sa nenašiel', val, true);
                return;
            }

            playBeep('OUT');
            const allSameName = matches.every(k => (inventory[k].name || '').trim().toLowerCase() === (inventory[matches[0]].name || '').trim().toLowerCase());
            const modalTitle = allSameName ? inventory[matches[0]].name : `"${val}"`;
            openBatchSelectModal(matches, modalTitle);
        }

        function manualByNumber() {
            unlockAudio();
            const inp = document.getElementById('manual-num');
            if (!inp) return;
            const rawVal = inp.value.trim().replace(/^#/, '');
            inp.value = '';
            if (!rawVal) return;

            const targetNum = parseInt(rawVal, 10);
            if (!Number.isFinite(targetNum) || targetNum <= 0) {
                playBeep('ERR');
                updateStatus('❌ Neplatné poradové číslo', rawVal, true);
                return;
            }

            const matches = Object.keys(inventory).filter(k => {
                const item = inventory[k];
                return item && (Number(item.qty) || 0) > 0 && Number(item.itemNumber) === targetNum;
            });

            if (matches.length === 0) {
                playBeep('ERR');
                updateStatus('❌ Položka s týmto číslom sa nenašla', `#${targetNum}`, true);
                return;
            }

            playBeep('OUT');
            const firstItem = inventory[matches[0]];
            openBatchSelectModal(matches, firstItem?.name || `#${targetNum}`);
        }

        function confirmScannerContinue() {
            unlockAudio();
            if (document.getElementById('manual-ean').value.trim()) {
                manualScan();
                return;
            }
            if (document.getElementById('manual-no-ean').value.trim()) {
                manualNoEan();
                return;
            }
            if (document.getElementById('manual-num')?.value.trim()) {
                manualByNumber();
                return;
            }
            playBeep('ERR');
            updateStatus('⚠️ Zadajte alebo odfoťte KÓD, NÁZOV či #', 'Potom stlačte Pokračovať', true);
        }

        function emptyFridge() {
            if (!confirm('Naozaj chcete vyprázdniť zásoby?\n(Naučené názvy produktov ostanú uložené v katalógu pre budúce skenovanie.)')) {
                return;
            }
            syncInventoryToCatalog();
            inventory = {};
            nextItemNumber = 1;
            saveAndRender();
            const bar = document.getElementById('last-scanned-bar');
            if (bar) bar.style.display = 'none';
            updateStatus('🧹 Zásoby vyprázdnené', 'Poradové číslo resetované na #1, katalóg zachovaný', true);
        }

        function updateStatus(title, sub, autoReset = false) {
            clearTimeout(statusClearTimer);
            const box = document.getElementById('status-box');
            if (!box) return;
            box.innerHTML = `
                <div class="status-title">${escapeHtml(title)}</div>
                <div class="status-sub">${escapeHtml(sub)}</div>
            `;
            if (autoReset) {
                statusClearTimer = setTimeout(() => {
                    box.innerHTML = `
                        <div class="status-title">Pripravený</div>
                        <div class="status-sub">Môžete skenovať ďalší produkt</div>
                    `;
                }, SAME_CODE_COOLDOWN_MS);
            }
        }

        function getExpiryBadgeHtml(expiryStr) {
            if (!expiryStr) return `<span class="badge badge-exp-ok">+ SPOTREBA</span>`;
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const expDate = new Date(expiryStr + 'T00:00:00');
            const diffDays = Math.round((expDate - today) / (1000 * 60 * 60 * 24));
            const formatted = formatDdMmRr(expDate);

            if (diffDays < 0) return `<span class="badge badge-exp-dead">PO ZÁRUKE (${formatted})</span>`;
            if (diffDays === 0) return `<span class="badge badge-exp-soon">DNES (${formatted})</span>`;
            if (diffDays <= 3) return `<span class="badge badge-exp-soon">DO ${diffDays} DNÍ (${formatted})</span>`;
            return `<span class="badge badge-exp-ok">📅 ${formatted}</span>`;
        }

        function getExpiryState(expiryStr) {
            if (!expiryStr) return 'ok';
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const expDate = new Date(expiryStr + 'T00:00:00');
            const diffDays = Math.round((expDate - today) / (1000 * 60 * 60 * 24));
            if (diffDays < 0) return 'expired';
            if (diffDays <= 3) return 'exp-soon';
            return 'ok';
        }

        function clearSearch() {
            document.getElementById('search-input').value = '';
            renderInventory();
        }

        function updateHideEmptyButton() {
            const btn = document.getElementById('btn-toggle-empty');
            if (!btn) return;
            const eyeOpenSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>`;
            const eyeOffSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.81 21.81 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a21.81 21.81 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
            if (!hideEmptyItems) {
                btn.classList.add('active');
                btn.innerHTML = `${eyeOpenSvg}<span>0 ks</span>`;
            } else {
                btn.classList.remove('active');
                btn.innerHTML = `${eyeOffSvg}<span>0 ks</span>`;
            }
        }

        function toggleHideEmpty() {
            hideEmptyItems = !hideEmptyItems;
            localStorage.setItem('fridge_hide_empty', String(hideEmptyItems));
            updateHideEmptyButton();
            renderInventory();
        }

        function saveAndRender(shouldSyncCatalog = true) {
            if (shouldSyncCatalog) {
                syncInventoryToCatalog();
            } else {
                saveCatalogLocal();
            }
            lastLocalUpdate = Date.now();
            saveLastUpdateLocal();
            saveNextNumberLocal();
            saveInventoryLocal();
            saveShoppingLocal();
            renderInventory();
            pushToCloud();
        }

        function compareInventoryKeys(a, b, sortBy = 'change-desc') {
            const itemA = inventory[a];
            const itemB = inventory[b];

            if (sortBy === 'alpha-asc') {
                const nameCmp = (itemA.name || '').localeCompare(itemB.name || '', 'sk', { sensitivity: 'base' });
                if (nameCmp !== 0) return nameCmp;
                return (Number(itemA.itemNumber) || 0) - (Number(itemB.itemNumber) || 0);
            }
            if (sortBy === 'alpha-desc') {
                const nameCmp = (itemB.name || '').localeCompare(itemA.name || '', 'sk', { sensitivity: 'base' });
                if (nameCmp !== 0) return nameCmp;
                return (Number(itemB.itemNumber) || 0) - (Number(itemA.itemNumber) || 0);
            }
            if (sortBy === 'batch-desc') {
                const diff = (Number(itemB.itemNumber) || 0) - (Number(itemA.itemNumber) || 0);
                if (diff !== 0) return diff;
                return (Number(itemB.updatedAt) || 0) - (Number(itemA.updatedAt) || 0);
            }
            if (sortBy === 'batch-asc') {
                const diff = (Number(itemA.itemNumber) || 0) - (Number(itemB.itemNumber) || 0);
                if (diff !== 0) return diff;
                return (Number(itemA.updatedAt) || 0) - (Number(itemB.updatedAt) || 0);
            }
            if (sortBy === 'change-asc') {
                const diff = (Number(itemA.updatedAt) || 0) - (Number(itemB.updatedAt) || 0);
                if (diff !== 0) return diff;
                return (Number(itemA.itemNumber) || 0) - (Number(itemB.itemNumber) || 0);
            }
            if (sortBy === 'exp-desc') {
                if (!itemA.expiry && !itemB.expiry) return (Number(itemA.updatedAt) || 0) - (Number(itemB.updatedAt) || 0);
                if (!itemA.expiry) return 1;
                if (!itemB.expiry) return -1;
                const expCmp = itemB.expiry.localeCompare(itemA.expiry);
                if (expCmp !== 0) return expCmp;
                return (Number(itemA.itemNumber) || 0) - (Number(itemB.itemNumber) || 0);
            }
            if (sortBy === 'exp-asc') {
                if (!!itemA.opened !== !!itemB.opened) return itemB.opened ? 1 : -1;
                if (!itemA.expiry && !itemB.expiry) return (Number(itemA.updatedAt) || 0) - (Number(itemB.updatedAt) || 0);
                if (!itemA.expiry) return 1;
                if (!itemB.expiry) return -1;
                const expCmp = itemA.expiry.localeCompare(itemB.expiry);
                if (expCmp !== 0) return expCmp;
                return (Number(itemA.itemNumber) || 0) - (Number(itemB.itemNumber) || 0);
            }
            const diff = (Number(itemB.updatedAt) || 0) - (Number(itemA.updatedAt) || 0);
            if (diff !== 0) return diff;
            return (Number(itemB.itemNumber) || 0) - (Number(itemA.itemNumber) || 0);
        }

        function renderInventory() {
            updateHideEmptyButton();
            const listEl = document.getElementById('inv-list');
            const query = document.getElementById('search-input').value.trim().toLowerCase();
            const sortBy = document.getElementById('sort-select').value;
            document.getElementById('clear-search-btn').style.display = query ? 'block' : 'none';

            const allKeys = Object.keys(inventory);
            let totalPieces = 0;
            let activeTypes = 0;

            allKeys.forEach(k => {
                const q = Number(inventory[k].qty) || 0;
                totalPieces += q;
                if (q > 0) activeTypes++;
            });

            document.getElementById('item-types-count').innerText = activeTypes;
            document.getElementById('total-count').innerText = totalPieces;
            updateAlertsButton();
            updateShoppingButton();

            const alertsModal = document.getElementById('alerts-modal');
            if (alertsModal && alertsModal.style.display === 'flex') {
                renderAlertsModal();
            }
            const shoppingModal = document.getElementById('shopping-modal');
            if (shoppingModal && shoppingModal.style.display === 'flex') {
                renderShoppingModal();
            }

            const filteredKeys = allKeys.filter(k => {
                const item = inventory[k];
                if (hideEmptyItems && (Number(item.qty) || 0) <= 0) return false;
                if (!query) return true;
                const storedDays = getStoredAfterOpenDays(item);
                const daysStr = storedDays !== '' ? `po otvorení ${storedDays} dní` : '';
                const eanStr = getItemEan(k, item).toLowerCase();
                const numStr = item.itemNumber ? `#${item.itemNumber}` : '';
                return (item.name || '').toLowerCase().includes(query) ||
                    daysStr.includes(query) ||
                    (item.afterOpenNote || '').toLowerCase().includes(query) ||
                    eanStr.includes(query) ||
                    numStr.includes(query) ||
                    k.toLowerCase().includes(query);
            });

            filteredKeys.sort((a, b) => compareInventoryKeys(a, b, sortBy));

            listEl.innerHTML = '';
            filteredKeys.forEach(code => {
                const item = inventory[code];
                const qty = Number(item.qty) || 0;
                const expState = getExpiryState(item.expiry);
                const dateInfo = getItemDateDisplay(item);

                const div = document.createElement('div');
                div.dataset.code = code;
                div.className = `inv-item ${item.opened ? 'opened' : ''} ${expState !== 'ok' ? expState : ''} ${qty === 0 ? 'empty' : ''} ${code === highlightedCode ? 'just-scanned' : ''}`;
                div.onclick = () => openEditModal(code);
                div.innerHTML = `
                    <div class="item-info">
                        <div class="item-name">${escapeHtml(item.name)}</div>
                        <div class="item-meta">
                            ${item.itemNumber ? `<span class="badge badge-num">#${escapeHtml(String(item.itemNumber))}</span>` : ''}
                            ${item.opened ? `<span class="badge badge-open">${escapeHtml(dateInfo.openedBadgeText)}</span>` : ''}
                            ${getAfterOpenBadgeHtml(item)}
                            ${getExpiryBadgeHtml(item.expiry)}
                            ${dateInfo.dateBadgeHtml}
                        </div>
                    </div>
                    <div class="item-controls">
                        ${qty === 0 ? `<button type="button" style="background:#14532d; color:#dcfce7; border:1px solid #22c55e; border-radius:7px; padding:4px 7px; font-size:0.78rem; font-weight:800; margin-right:6px; cursor:pointer;" onclick="event.stopPropagation(); addItemToShoppingList(getItemEan(this.closest('.inv-item').dataset.code, inventory[this.closest('.inv-item').dataset.code]), inventory[this.closest('.inv-item').dataset.code].name, 1, true); playBeep('IN');" title="Pridať do košíka na nákup">+🛒</button>` : ''}
                        <div class="qty-badge">${qty} ks</div>
                    </div>
                `;
                listEl.appendChild(div);
            });
        }

        function stopTurboDecoder() {
            if (turboInterval) {
                clearInterval(turboInterval);
                turboInterval = null;
            }
            isTurboDetecting = false;
        }

        function startTurboDecoder() {
            stopTurboDecoder();
            const hasNative = 'BarcodeDetector' in window;
            if (!hasNative && typeof window.jsQR !== 'function') return;

            if (hasNative && !nativeDetector) {
                try {
                    nativeDetector = new window.BarcodeDetector({
                        formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e', 'data_matrix', 'qr_code']
                    });
                } catch (e) {
                    nativeDetector = null;
                }
            }

            const turboCanvas = document.createElement('canvas');
            const ctx = turboCanvas.getContext('2d', { willReadFrequently: true });

            turboInterval = setInterval(async () => {
                if (!shouldScannerDecode() || isTurboDetecting) return;
                const video = document.querySelector('#reader video');
                if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) return;

                const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
                const isQrCloudMode = camOverlayOpen && buyCameraPurpose === 'CLOUD_QR';

                if (!isQrCloudMode && !nativeDetector) return;

                isTurboDetecting = true;
                try {
                    const vw = video.videoWidth;
                    const vh = video.videoHeight;

                    if (isQrCloudMode) {
                        if (typeof window.jsQR === 'function') {
                            const size = Math.min(vw, vh, 640);
                            const sx = Math.floor((vw - size) / 2);
                            const sy = Math.floor((vh - size) / 2);
                            turboCanvas.width = size;
                            turboCanvas.height = size;
                            ctx.setTransform(1, 0, 0, 1, 0, 0);
                            ctx.filter = 'none';
                            ctx.drawImage(video, sx, sy, size, size, 0, 0, size, size);
                            const imgData = ctx.getImageData(0, 0, size, size);
                            const qrRes = window.jsQR(imgData.data, imgData.width, imgData.height, {
                                inversionAttempts: 'attemptBoth'
                            });
                            if (qrRes && qrRes.data) {
                                handleCloudQrDecoded(qrRes.data, true);
                                return;
                            }
                        }

                        if (nativeDetector) {
                            turboCanvas.width = vw;
                            turboCanvas.height = vh;
                            ctx.setTransform(1, 0, 0, 1, 0, 0);
                            ctx.filter = 'none';
                            ctx.drawImage(video, 0, 0, vw, vh, 0, 0, vw, vh);
                            const barcodes = await nativeDetector.detect(turboCanvas);
                            if (barcodes && barcodes.length > 0) {
                                handleCloudQrDecoded(barcodes[0].rawValue, true);
                            }
                        }
                        return;
                    }

                    const cropW = Math.floor(vw * 0.85);
                    const cropH = Math.floor(vh * 0.65);
                    const cropX = Math.floor((vw - cropW) / 2);
                    const cropY = Math.floor((vh - cropH) / 2);

                    turboCanvas.width = cropW;
                    turboCanvas.height = cropH;
                    ctx.setTransform(1, 0, 0, 1, 0, 0);
                    ctx.filter = 'none';
                    ctx.drawImage(video, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

                    let barcodes = await nativeDetector.detect(turboCanvas);

                    if ((!barcodes || barcodes.length === 0) && isCameraMirrored === true) {
                        ctx.save();
                        ctx.setTransform(1, 0, 0, 1, 0, 0);
                        ctx.translate(cropW, 0);
                        ctx.scale(-1, 1);
                        ctx.drawImage(video, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
                        ctx.restore();
                        barcodes = await nativeDetector.detect(turboCanvas);
                    }

                    if (barcodes && barcodes.length > 0) {
                        for (const bc of barcodes) {
                            const parsed = parseScannedBarcode(bc.rawValue, bc.format);
                            if ((parsed.ean && isValidEanChecksum(parsed.ean, parsed.isGs1)) || (parsed.isGs1 && parsed.expiry)) {
                                processScannedResult(parsed, true);
                                break;
                            }
                        }
                    }
                } catch (e) {
                } finally {
                    isTurboDetecting = false;
                }
            }, 350);
        }

        function updateMirrorButton() {
            const btn = document.getElementById('btn-mirror-cam');
            if (btn) {
                btn.classList.toggle('start-cam-btn', isCameraMirrored);
            }
        }

        function toggleCameraMirror() {
            unlockAudio();
            isCameraMirrored = !isCameraMirrored;
            const vid = document.querySelector('#reader video');
            if (vid) {
                vid.classList.toggle('mirrored', isCameraMirrored);
            }
            updateMirrorButton();
        }

        function updateCameraToggleButton() {
            const btn = document.getElementById('btn-toggle-cam');
            if (!btn) return;
            if (isCameraRunning) {
                btn.innerText = '⏹ Vypnúť';
                btn.classList.add('stop-btn');
                btn.classList.remove('start-cam-btn');
            } else {
                btn.innerText = '📷 Zapnúť';
                btn.classList.remove('stop-btn');
                btn.classList.add('start-cam-btn');
            }
        }

        function toggleCamera() {
            unlockAudio();
            if (isCameraRunning) {
                stopCamera();
            } else {
                initCameras();
            }
        }

        async function initCameras() {
            updateStatus('🔍 Zapínam kameru...', 'Povoľte fotoaparát v prehliadači');
            try {
                cameras = await Html5Qrcode.getCameras();
                if (!cameras || cameras.length === 0) {
                    updateStatus('❌ Žiadna kamera', 'Zariadenie nenašlo kameru');
                    return;
                }
                const backIdx = cameras.findIndex(c => /back|rear|env|zadn/i.test(c.label));
                currentCameraIndex = backIdx !== -1 ? backIdx : 0;
                await startSelectedCamera();
            } catch (err) {
                updateStatus('⚠️ Prístup ku kamere zamietnutý', 'Povoľte kameru v nastaveniach');
            }
        }

        async function startSelectedCamera() {
            if (!cameras.length) return;
            const cam = cameras[currentCameraIndex];
            isFrontCamera = /front|user|predn|čelní|facetime/i.test(cam.label || '');
            isCameraMirrored = isFrontCamera;
            updateMirrorButton();

            stopTurboDecoder();

            if (!html5QrCode) {
                html5QrCode = new Html5Qrcode("reader", {
                    useBarCodeDetectorIfSupported: true,
                    formatsToSupport: [
                        Html5QrcodeSupportedFormats.EAN_13,
                        Html5QrcodeSupportedFormats.EAN_8,
                        Html5QrcodeSupportedFormats.UPC_A,
                        Html5QrcodeSupportedFormats.UPC_E,
                        Html5QrcodeSupportedFormats.DATA_MATRIX,
                        Html5QrcodeSupportedFormats.QR_CODE
                    ]
                });
            } else if (isCameraRunning) {
                await html5QrCode.stop();
                isCameraRunning = false;
                clearCameraInactivityTimer();
                updateCameraToggleButton();
            }

            try {
                const targetFps = ('BarcodeDetector' in window) ? 6 : 20;
                await html5QrCode.start(
                    cam.id,
                    {
                        fps: targetFps,
                        qrbox: (viewfinderWidth, viewfinderHeight) => {
                            const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
                            if (camOverlayOpen && buyCameraPurpose === 'CLOUD_QR') {
                                const side = Math.floor(Math.min(viewfinderWidth, viewfinderHeight) * 0.82);
                                return { width: side, height: side };
                            }
                            return {
                                width: Math.floor(viewfinderWidth * 0.94),
                                height: Math.floor(viewfinderHeight * 0.72)
                            };
                        },
                        disableFlip: false,
                        videoConstraints: {
                            deviceId: { exact: cam.id },
                            width: { ideal: 1280 },
                            height: { ideal: 720 }
                        }
                    },
                    (decodedText, decodedResult) => {
                        if (!shouldScannerDecode()) return;
                        const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
                        if (camOverlayOpen && buyCameraPurpose === 'CLOUD_QR') {
                            handleCloudQrDecoded(decodedText, true);
                            return;
                        }
                        const fmt = decodedResult?.result?.format?.formatName || '';
                        const parsed = parseScannedBarcode(decodedText, fmt);
                        if ((parsed.ean && isValidEanChecksum(parsed.ean, parsed.isGs1)) || (parsed.isGs1 && parsed.expiry)) {
                            processScannedResult(parsed, true);
                        }
                    },
                    () => {}
                );
                isCameraRunning = true;
                resetCameraInactivityTimer();
                updateCameraToggleButton();
                updateLaserLineVisibility();
                document.getElementById('start-cam-overlay').style.display = 'none';

                const vid = document.querySelector('#reader video');
                if (vid) {
                    vid.setAttribute('playsinline', 'true');
                    vid.setAttribute('muted', 'true');
                    vid.muted = true;
                    vid.classList.toggle('mirrored', isCameraMirrored);
                    if (isFrontCamera && vid.srcObject) {
                        const track = vid.srcObject.getVideoTracks()[0];
                        if (track && track.getCapabilities) {
                            const caps = track.getCapabilities();
                            if (caps && caps.zoom) {
                                track.applyConstraints({
                                    advanced: [{ zoom: Math.min(1.4, caps.zoom.max) }]
                                }).catch(() => {});
                            }
                        }
                    }
                }

                startTurboDecoder();

                const camOverlayOpen = document.getElementById('camera-overlay-modal')?.style.display === 'flex';
                if (camOverlayOpen && buyCameraPurpose === 'CLOUD_QR') {
                    updateStatus('✅ Kamera beží – načítajte QR kód', 'Namierte kameru na QR kód nastavení Cloudu');
                } else if (camOverlayOpen && buyCameraPurpose === 'NAME') {
                    updateStatus('✅ Kamera beží – odfoťte názov', 'Ťuknite na obraz kamery pre odfotenie názvu');
                } else if (camOverlayOpen && buyCameraPurpose === 'EXP') {
                    updateStatus('✅ Kamera beží – odfoťte spotrebu', 'Ťuknite na obraz kamery pre odfotenie spotreby');
                } else {
                    updateStatus(
                        '📷 Skenovanie EAN / DataMatrix aktívne',
                        isFrontCamera ? 'Predná kamera: držte kód cca 30–40 cm od kamery' : (cam.label || `Kamera ${currentCameraIndex + 1}`)
                    );
                }
            } catch (err) {
                isCameraRunning = false;
                clearCameraInactivityTimer();
                updateCameraToggleButton();
                updateStatus('⚠️ Chyba spustenia kamery', String(err));
            }
        }

        async function stopCamera(silent = false) {
            stopTurboDecoder();
            clearCameraInactivityTimer();
            if (html5QrCode && isCameraRunning) {
                try {
                    await html5QrCode.stop();
                } catch (e) {}
                isCameraRunning = false;
            }
            updateCameraToggleButton();
            const overlay = document.getElementById('start-cam-overlay');
            if (overlay) overlay.style.display = 'flex';
            if (!silent) {
                updateStatus('⏹ Kamera vypnutá', 'Šetrí sa batéria mobilu/tabletu');
            }
        }

        function switchCamera() {
            unlockAudio();
            if (cameras.length <= 1) {
                initCameras();
                return;
            }
            currentCameraIndex = (currentCameraIndex + 1) % cameras.length;
            startSelectedCamera();
        }

        function openEditModal(batchKey) {
            if (!inventory[batchKey]) return;
            editingKey = batchKey;
            const item = inventory[batchKey];
            const numTag = item.itemNumber ? `#${item.itemNumber}` : '—';
            const eanText = getItemEan(batchKey, item) || '—';
            const initQty = getItemInitialQty(item);
            const curQty = Number(item.qty) || 0;
            const consumedQty = Math.max(0, initQty - curQty);

            const statusEl = document.getElementById('edit-current-status');
            if (statusEl) {
                statusEl.innerHTML = `🏷️ Poradie: <strong>${escapeHtml(numTag)}</strong> • KÓD: <strong>${escapeHtml(eanText)}</strong><br>📊 Kúpené: <strong>${initQty} ks</strong> • Spotrebované: <strong>${consumedQty} ks</strong>`;
            }

            const moveBtn = document.getElementById('btn-edit-move-room');
            if (moveBtn) {
                const currentRoom = getCurrentRoomId();
                const hasOtherRooms = getRoomsList().some(r => r.id !== currentRoom);
                moveBtn.style.display = (curQty > 0 && hasOtherRooms) ? 'block' : 'none';
            }

            document.getElementById('edit-added-date-input').value = getAddedDateIso(item);
            document.getElementById('edit-qty-input').value = curQty;
            document.getElementById('edit-name-input').value = item.name || '';
            setDateInputValue('edit-exp-input', item.expiry || '');

            const isOpened = !!item.opened;
            document.getElementById('edit-opened-check').checked = isOpened;
            setDateInputValue('edit-opened-date-input', (isOpened && item.openedDate) ? item.openedDate : '');

            const storedDays = getStoredAfterOpenDays(item);
            document.getElementById('edit-after-open-input').value = storedDays !== '' ? storedDays : '';

            document.getElementById('edit-modal').style.display = 'flex';
            scrollModalToTop('edit-modal');
        }

        async function closeEditModal() {
            blurActiveElement();
            if (cameraTargetModal === 'EDIT' && document.getElementById('camera-overlay-modal')?.style.display === 'flex') {
                await closeBuyCameraOverlay(false);
            }
            document.getElementById('edit-modal').style.display = 'none';
            editingKey = null;
            lastScanTime = Date.now();
        }

        function addCurrentEditItemToShopping() {
            if (!editingKey || !inventory[editingKey]) return;
            const item = inventory[editingKey];
            const nameVal = document.getElementById('edit-name-input').value.trim() || item.name || '';
            const itemEan = getItemEan(editingKey, item);
            addItemToShoppingList(itemEan, nameVal, 1, true);
            playBeep('IN');
        }

        function openMoveBatchModal() {
            if (!editingKey || !inventory[editingKey]) return;
            const item = inventory[editingKey];
            const curQty = Math.max(0, Number(item.qty) || 0);
            if (curQty <= 0) return;

            const currentRoom = getCurrentRoomId();
            const otherRooms = getRoomsList().filter(r => r.id !== currentRoom);
            if (!otherRooms.length) {
                showToast('⚠️ Neexistuje žiadna ďalšia zásobáreň');
                return;
            }

            const selectEl = document.getElementById('move-target-room-select');
            const qtyInp = document.getElementById('move-batch-qty-input');
            const titleEl = document.getElementById('move-batch-title');

            if (titleEl) {
                titleEl.innerText = `📦 Presunúť: ${item.name || 'Produkt'}`;
            }

            if (selectEl) {
                selectEl.innerHTML = '';
                otherRooms.forEach(r => {
                    const opt = document.createElement('option');
                    opt.value = r.id;
                    opt.textContent = r.label || r.id;
                    selectEl.appendChild(opt);
                });
            }

            if (qtyInp) {
                qtyInp.min = '1';
                qtyInp.max = String(curQty);
                qtyInp.value = String(curQty);
            }

            document.getElementById('move-batch-modal').style.display = 'flex';
            scrollModalToTop('move-batch-modal');
        }

        function changeMoveBatchQty(delta) {
            if (!editingKey || !inventory[editingKey]) return;
            const curQty = Math.max(1, Number(inventory[editingKey].qty) || 1);
            const inp = document.getElementById('move-batch-qty-input');
            if (!inp) return;
            const current = parseInt(inp.value, 10) || 1;
            inp.value = String(Math.min(curQty, Math.max(1, current + delta)));
        }

        function closeMoveBatchModal() {
            blurActiveElement();
            document.getElementById('move-batch-modal').style.display = 'none';
        }

        async function confirmMoveBatch() {
            if (!editingKey || !inventory[editingKey]) return;
            const item = inventory[editingKey];
            const curQty = Math.max(0, Number(item.qty) || 0);
            if (curQty <= 0) return;

            const selectEl = document.getElementById('move-target-room-select');
            const qtyInp = document.getElementById('move-batch-qty-input');
            const targetRoomId = selectEl ? selectEl.value : '';
            if (!targetRoomId || targetRoomId === getCurrentRoomId()) return;

            const moveQty = Math.min(curQty, Math.max(1, parseInt(qtyInp ? qtyInp.value : '1', 10) || 1));
            const targetRoomObj = getRoomsList().find(r => r.id === targetRoomId);
            const targetRoomLabel = (targetRoomObj && targetRoomObj.label) ? targetRoomObj.label : targetRoomId;

            const itemEan = getItemEan(editingKey, item);
            const itemName = item.name || `Produkt (${itemEan})`;

            if (moveQty >= curQty) {
                delete inventory[editingKey];
            } else {
                item.qty = curQty - moveQty;
                item.initialQty = Math.max(item.qty, getItemInitialQty(item) - moveQty);
                item.updatedAt = Date.now();
                item.updatedTime = new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });
            }

            const targetKeys = getStorageKeys(targetRoomId);
            let targetRawInv = {};
            let targetCatalog = {};
            let targetShopping = [];
            try {
                targetRawInv = JSON.parse(localStorage.getItem(targetKeys.inventory)) || {};
            } catch (e) {
                targetRawInv = {};
            }
            try {
                targetCatalog = JSON.parse(localStorage.getItem(targetKeys.catalog)) || {};
            } catch (e) {
                targetCatalog = {};
            }
            try {
                targetShopping = normalizeShoppingList(JSON.parse(localStorage.getItem(targetKeys.shopping)));
            } catch (e) {
                targetShopping = [];
            }

            const storedTargetNext = Number(localStorage.getItem(targetKeys.nextNumber)) || 1;
            const migratedTarget = migrateInventoryData(targetRawInv, storedTargetNext);
            const targetInv = migratedTarget.inventory;
            const targetNum = migratedTarget.nextItemNumber;
            const nextTargetNum = targetNum + 1;

            const safeEan = String(itemEan || 'NOEAN').replace(/[^a-zA-Z0-9_-]/g, '_');
            let newBatchKey = `batch_${targetNum}_${safeEan}_${Date.now()}`;
            let suffix = 1;
            while (targetInv[newBatchKey]) {
                newBatchKey = `batch_${targetNum}_${safeEan}_${Date.now()}_${suffix++}`;
            }

            const nowMs = Date.now();
            const movedRecord = {
                ean: itemEan,
                itemNumber: targetNum,
                name: itemName,
                qty: moveQty,
                initialQty: moveQty,
                opened: !!item.opened,
                expiry: item.expiry || '',
                afterOpenDays: getStoredAfterOpenDays(item) !== '' ? getStoredAfterOpenDays(item) : null,
                addedDate: getAddedDateIso(item) || formatLocalDate(new Date()),
                updatedAt: nowMs,
                updatedTime: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' })
            };
            if (item.opened && item.openedDate) {
                movedRecord.openedDate = item.openedDate;
            }
            targetInv[newBatchKey] = movedRecord;

            if (itemEan && !itemEan.startsWith('BEZ-EAN-') && !isPlaceholderName(itemName, itemEan)) {
                targetCatalog[itemEan] = itemName;
            }

            localStorage.setItem(targetKeys.inventory, JSON.stringify(targetInv));
            localStorage.setItem(targetKeys.catalog, JSON.stringify(targetCatalog));
            localStorage.setItem(targetKeys.nextNumber, String(nextTargetNum));
            localStorage.setItem(targetKeys.lastUpdate, String(nowMs));

            if (cloudConfig.url) {
                const targetCloudBase = `${cloudConfig.url}/fridges/${targetRoomId}.json`;
                const targetCloudUrl = cloudConfig.secret
                    ? `${targetCloudBase}?auth=${encodeURIComponent(cloudConfig.secret)}`
                    : targetCloudBase;
                fetch(targetCloudUrl, {
                    method: 'PUT',
                    body: JSON.stringify({
                        inventory: targetInv,
                        productCatalog: targetCatalog,
                        shoppingList: targetShopping,
                        nextItemNumber: nextTargetNum,
                        geminiKey: cloudConfig.geminiKey || '',
                        updatedAt: nowMs
                    })
                }).catch(() => {});
            }

            saveAndRender();
            closeMoveBatchModal();
            await closeEditModal();
            playBeep('IN');
            showToast(`✅ Presunuté ${moveQty} ks do: ${targetRoomLabel}`);
        }

        function saveEditModal() {
            if (!editingKey || !inventory[editingKey]) return;
            const item = inventory[editingKey];
            const prevQty = Number(item.qty) || 0;
            const initialQty = getItemInitialQty(item);
            const newName = document.getElementById('edit-name-input').value.trim();
            const newQty = Math.max(0, parseInt(document.getElementById('edit-qty-input').value, 10) || 0);
            const afterOpenDays = parseAfterOpenDays(document.getElementById('edit-after-open-input').value);
            const newExp = document.getElementById('edit-exp-input').value;
            const newAddedDate = document.getElementById('edit-added-date-input').value;
            const isOpened = document.getElementById('edit-opened-check').checked;
            const newOpenedDate = document.getElementById('edit-opened-date-input').value;
            const itemEan = getItemEan(editingKey, item);

            if (newName) {
                item.name = newName;
                if (saveToCatalog(itemEan, newName)) {
                    saveCatalogLocal();
                }
            }
            item.qty = newQty;
            item.initialQty = newQty > initialQty ? newQty : initialQty;
            item.afterOpenDays = afterOpenDays;
            delete item.afterOpenNote;
            item.expiry = newExp || '';

            if (newAddedDate) {
                item.addedDate = newAddedDate;
            } else {
                delete item.addedDate;
            }

            const finalOpened = newQty > 0 ? isOpened : false;
            item.opened = finalOpened;
            if (finalOpened) {
                item.openedDate = newOpenedDate || item.openedDate || formatLocalDate(new Date());
            } else {
                delete item.openedDate;
            }

            item.updatedAt = Date.now();
            item.updatedTime = new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });

            if (prevQty > 0 && newQty === 0) {
                if (!hasRemainingStock(itemEan, item.name)) {
                    addItemToShoppingList(itemEan, item.name, 1, true);
                }
            }
            saveAndRender();
            closeEditModal();
        }

        function deleteCurrentItem() {
            if (!editingKey || !inventory[editingKey]) return;
            const item = inventory[editingKey];
            const curQty = Number(item.qty) || 0;
            const ans = prompt(
                `Položka "${item.name}" má momentálne ${curQty} ks.\n\n` +
                `• Zadajte 0 pre úplné ZMAZANIE položky\n` +
                `• Alebo zadajte nový počet kusov (napr. ${Math.max(0, curQty - 1)})\n` +
                `• Stlačte Zrušiť pre návrat bez zmeny:`,
                '0'
            );
            if (ans === null) return;
            const trimmed = ans.trim();
            if (trimmed === '' || trimmed === '0') {
                delete inventory[editingKey];
                saveAndRender();
                closeEditModal();
                showToast(`🗑 Položka zmazaná: ${item.name}`);
                return;
            }
            const parsedQty = parseInt(trimmed, 10);
            if (!Number.isFinite(parsedQty) || parsedQty < 0) {
                showToast('⚠️ Neplatný počet kusov');
                return;
            }
            item.qty = parsedQty;
            if (parsedQty === 0) {
                item.opened = false;
                delete item.openedDate;
            }
            item.updatedAt = Date.now();
            item.updatedTime = new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });
            saveAndRender();
            closeEditModal();
            showToast(`✅ Počet kusov upravený na: ${parsedQty} ks`);
        }

        function parseDetectedDate(text) {
            let work = String(text || '').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
            if (!work) return null;

            const isValidYMD = (y, m, d) => {
                if (y < 2020 || y > 2099 || m < 1 || m > 12 || d < 1 || d > 31) return false;
                const dt = new Date(y, m - 1, d);
                return dt.getFullYear() === y && dt.getMonth() === (m - 1) && dt.getDate() === d;
            };

            const candidates = [];

            const consumeMatches = (regex, handler) => {
                let m;
                while ((m = regex.exec(work)) !== null) {
                    const token = m[1];
                    const offsetInFull = m[0].indexOf(token);
                    const start = m.index + offsetInFull;
                    const end = start + token.length;
                    const formatted = handler(m);
                    if (formatted) {
                        candidates.push(formatted);
                    }
                    work = work.slice(0, start) + ' '.repeat(token.length) + work.slice(end);
                }
            };

            consumeMatches(
                /(?:^|[^\d])((20\d{2})\s*[.\-\/:\s]\s*(0?[1-9]|1[0-2])\s*[.\-\/:\s]\s*(0?[1-9]|[12]\d|3[01]))(?=[^\d]|$)/,
                (m) => {
                    const year = Number(m[2]);
                    const month = Number(m[3]);
                    const day = Number(m[4]);
                    if (isValidYMD(year, month, day)) {
                        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    }
                    return null;
                }
            );

            consumeMatches(
                /(?:^|[^\d])((0?[1-9]|[12]\d|3[01])\s*[.\-\/:\s]\s*(0?[1-9]|1[0-2])\s*[.\-\/:\s]\s*(20\d{2}))(?=[^\d]|$)/,
                (m) => {
                    const day = Number(m[2]);
                    const month = Number(m[3]);
                    const year = Number(m[4]);
                    if (isValidYMD(year, month, day)) {
                        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    }
                    return null;
                }
            );

            consumeMatches(
                /(?:^|[^\d])((0?[1-9]|[12]\d|3[01])\s*[.\-\/:\s]\s*(0?[1-9]|1[0-2])\s*[.\-\/:\s]\s*(\d{2}))(?=[^\d]|$)/,
                (m) => {
                    const day = Number(m[2]);
                    const month = Number(m[3]);
                    const year = 2000 + Number(m[4]);
                    if (isValidYMD(year, month, day)) {
                        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                    }
                    return null;
                }
            );

            consumeMatches(
                /(?:^|[^\d])((0?[1-9]|1[0-2])\s*[.\-\/:\s]\s*(20\d{2}))(?=[^\d]|$)/,
                (m) => {
                    const month = Number(m[2]);
                    const year = Number(m[3]);
                    if (year >= 2020 && year <= 2099 && month >= 1 && month <= 12) {
                        const lastDay = new Date(year, month, 0).getDate();
                        return `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
                    }
                    return null;
                }
            );

            consumeMatches(
                /(?:^|[^\d])((0?[1-9]|1[0-2])\s*[.\-\/:]\s*(\d{2}))(?=[^\d]|$)/,
                (m) => {
                    const month = Number(m[2]);
                    const year = 2000 + Number(m[3]);
                    if (year >= 2020 && year <= 2099 && month >= 1 && month <= 12) {
                        const lastDay = new Date(year, month, 0).getDate();
                        return `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
                    }
                    return null;
                }
            );

            consumeMatches(
                /(?:^|[^\d])((0?[1-9]|1[0-2])\s+(2\d|3\d|4[0-5]))(?=[^\d]|$)/,
                (m) => {
                    const month = Number(m[2]);
                    const year = 2000 + Number(m[3]);
                    if (year >= 2020 && year <= 2099 && month >= 1 && month <= 12) {
                        const lastDay = new Date(year, month, 0).getDate();
                        return `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;
                    }
                    return null;
                }
            );

            if (candidates.length === 0) return null;

            const todayStr = formatLocalDate(new Date());
            const futureOrToday = candidates.filter(d => d >= todayStr);
            const pool = futureOrToday.length > 0 ? futureOrToday : candidates;
            pool.sort((a, b) => b.localeCompare(a));
            return pool[0];
        }

        function exportBackup() {
            syncInventoryToCatalog();
            const payload = {
                inventory,
                productCatalog,
                shoppingList,
                nextItemNumber,
                room: getCurrentRoomId(),
                exportedAt: new Date().toISOString()
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `chladnicka-${getCurrentRoomId()}-zaloha-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
            URL.revokeObjectURL(url);
        }

        function importBackup(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    const rawInv = data.inventory || {};
                    const rawNext = data.nextItemNumber || 1;
                    const migrated = migrateInventoryData(rawInv, rawNext);
                    inventory = migrated.inventory;
                    nextItemNumber = migrated.nextItemNumber;
                    if (data.productCatalog) productCatalog = data.productCatalog;
                    if (Array.isArray(data.shoppingList)) {
                        shoppingList = normalizeShoppingList(data.shoppingList);
                    }
                    syncInventoryToCatalog();
                    saveCatalogLocal();
                    saveShoppingLocal();
                    saveNextNumberLocal();
                    saveAndRender();
                    updateStatus('✅ Záloha obnovená', 'Dáta boli úspešne načítané', true);
                } catch (err) {
                    updateStatus('❌ Chybný súbor zálohy', 'Nepodarilo sa načítať JSON', true);
                }
            };
            reader.readAsText(file);
        }

        function openCloudModal() {
            document.getElementById('cloud-url-input').value = cloudConfig.url || '';
            document.getElementById('cloud-room-input').value = (cloudConfig.room || '').toLowerCase();
            document.getElementById('cloud-secret-input').value = cloudConfig.secret || '';
            document.getElementById('cloud-gemini-key-input').value = cloudConfig.geminiKey || '';
            document.getElementById('cloud-modal').style.display = 'flex';
            scrollModalToTop('cloud-modal');
        }

        async function closeCloudModal() {
            if (cameraTargetModal === 'CLOUD' && document.getElementById('camera-overlay-modal')?.style.display === 'flex') {
                await closeBuyCameraOverlay(false);
            }
            document.getElementById('cloud-modal').style.display = 'none';
            lastScanTime = Date.now();
        }

        async function saveCloudConfig() {
            const prevRoom = getCurrentRoomId();
            const url = document.getElementById('cloud-url-input').value.trim().replace(/\/+$/, '');
            const room = document.getElementById('cloud-room-input').value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
            const secret = document.getElementById('cloud-secret-input').value.trim();
            const geminiKey = document.getElementById('cloud-gemini-key-input').value.trim();
            cloudConfig = { url, room, geminiKey, secret };
            localStorage.setItem('fridge_cloud', JSON.stringify(cloudConfig));

            const nextRoom = getCurrentRoomId();
            ensureRoomInList(nextRoom);

            if (prevRoom !== nextRoom) {
                const nextKeys = getStorageKeys(nextRoom);
                if (prevRoom === 'default' && localStorage.getItem(nextKeys.inventory) === null && (Object.keys(inventory).length > 0 || shoppingList.length > 0)) {
                    saveInventoryLocal();
                    saveCatalogLocal();
                    saveShoppingLocal();
                    saveLastUpdateLocal();
                    saveNextNumberLocal();
                } else {
                    loadRoomData(nextRoom);
                    renderInventory();
                }
            }

            renderFridgeSwitcher();
            await closeCloudModal();

            if (!url || !room) return;

            try {
                const res = await fetch(buildCloudUrl());
                const data = await res.json();
                if (!data) {
                    if (Object.keys(inventory).length > 0 || shoppingList.length > 0 || geminiKey) {
                        lastLocalUpdate = Date.now();
                        saveLastUpdateLocal();
                        await pushToCloud();
                    }
                } else {
                    applyIncomingCloudData(data);
                    if (geminiKey && geminiKey !== (data.geminiKey || '')) {
                        lastLocalUpdate = Date.now();
                        saveLastUpdateLocal();
                        await pushToCloud();
                    }
                }
            } catch (e) {}

            startCloudSync();
        }

        function disconnectCloud() {
            if (!confirm('Naozaj chcete odpojiť Cloud synchronizáciu?\n(URL databázy a kľúč budú z tohto zariadenia vymazané.)')) return;
            cloudConfig = { url: '', room: cloudConfig.room || '', geminiKey: cloudConfig.geminiKey || '', secret: '' };
            localStorage.setItem('fridge_cloud', JSON.stringify(cloudConfig));
            document.getElementById('sync-dot').classList.remove('online');
            clearInterval(cloudPollTimer);
            closeCloudModal();
        }

        async function pushToCloud() {
            if (!cloudConfig.url || !cloudConfig.room) return;
            if (isPushingToCloud) {
                cloudPushQueued = true;
                return;
            }
            isPushingToCloud = true;
            cloudPushQueued = false;
            try {
                const res = await fetch(buildCloudUrl(), {
                    method: 'PUT',
                    body: JSON.stringify({
                        inventory,
                        productCatalog,
                        shoppingList,
                        nextItemNumber,
                        geminiKey: cloudConfig.geminiKey || '',
                        updatedAt: lastLocalUpdate || Date.now()
                    })
                });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                document.getElementById('sync-dot').classList.add('online');
            } catch (e) {
                document.getElementById('sync-dot').classList.remove('online');
            } finally {
                isPushingToCloud = false;
                if (cloudPushQueued) {
                    cloudPushQueued = false;
                    pushToCloud();
                }
            }
        }

        async function pullFromCloud() {
            if (document.visibilityState === 'hidden') return;
            if (!cloudConfig.url || !cloudConfig.room || isPushingToCloud) return;
            const requestRoom = getCurrentRoomId();
            try {
                const res = await fetch(buildCloudUrl());
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const data = await res.json();
                if (isPushingToCloud || requestRoom !== getCurrentRoomId()) return;
                applyIncomingCloudData(data);
                document.getElementById('sync-dot').classList.add('online');
            } catch (e) {
                document.getElementById('sync-dot').classList.remove('online');
                const safeUrl = `${cloudConfig.url}/fridges/${getCurrentRoomId()}.json`;
                updateStatus(`❌ Cloud chyba: ${e.message}`, safeUrl);
            }
        }

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                pullFromCloud();
            } else if (document.visibilityState === 'hidden') {
                stopCamera(false);
            }
        });

        function startCloudSync() {
            clearInterval(cloudPollTimer);
            if (!cloudConfig.url || !cloudConfig.room) return;
            pullFromCloud();
            cloudPollTimer = setInterval(pullFromCloud, 10000);
        }

        initUiIcons();
        syncInventoryToCatalog();
        renderFridgeSwitcher();
        renderInventory();
        startCloudSync();