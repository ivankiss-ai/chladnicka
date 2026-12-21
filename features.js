function bytesToBase64(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) {
        bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin);
}

function base64ToBytes(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
}

async function derivePinAesKey(pin, saltBytes) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
        'raw',
        enc.encode(String(pin)),
        { name: 'PBKDF2' },
        false,
        ['deriveKey']
    );
    return crypto.subtle.deriveKey(
        {
            name: 'PBKDF2',
            salt: saltBytes,
            iterations: 100000,
            hash: 'SHA-256'
        },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    );
}

async function encryptCloudPayloadWithPin(payloadObj, pin) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await derivePinAesKey(pin, salt);
    const encoded = new TextEncoder().encode(JSON.stringify(payloadObj));
    const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
    return {
        fridgeCloudEnc: 1,
        salt: bytesToBase64(salt),
        iv: bytesToBase64(iv),
        data: bytesToBase64(new Uint8Array(cipherBuf))
    };
}

async function decryptCloudPayloadWithPin(encObj, pin) {
    const salt = base64ToBytes(encObj.salt);
    const iv = base64ToBytes(encObj.iv);
    const cipherBytes = base64ToBytes(encObj.data);
    const key = await derivePinAesKey(pin, salt);
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipherBytes);
    return JSON.parse(new TextDecoder().decode(plainBuf));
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

function normalizeForVoiceSearch(str) {
    return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/#/g, ' ')
        .replace(/\s+/g, ' ')
        .toLowerCase()
        .trim();
}

let voiceRetryCount = 0;
let voiceStartTimestamp = 0;
let voiceSessionTimer = null;

function setVoiceListeningState(listening) {
    isVoiceListening = !!listening;
    const btn = document.getElementById('btn-voice-rec');
    if (!btn) return;
    if (isVoiceListening) {
        btn.innerText = '🛑 Zastaviť nahrávanie';
        btn.style.background = '#ea580c';
    } else {
        btn.innerHTML = MIC_SVG_ICON + ' <span>Začnite hovoriť...</span>';
        btn.style.background = '#dc2626';
    }
}

function stopVoiceRecognition() {
    voiceRetryCount = 99;
    if (voiceSessionTimer) {
        clearTimeout(voiceSessionTimer);
        voiceSessionTimer = null;
    }
    if (voiceRecognition) {
        const rec = voiceRecognition;
        voiceRecognition = null;
        try { rec.abort(); } catch (e) {}
        try { rec.stop(); } catch (e) {}
    }
    setVoiceListeningState(false);
}

function openVoiceModal() {
    unlockAudio();
    const modal = document.getElementById('voice-modal');
    const statusEl = document.getElementById('voice-status-text');
    const inp = document.getElementById('voice-transcript-input');
    if (!modal) return;
    if (statusEl) statusEl.innerText = '';
    if (inp) inp.value = '';
    setVoiceListeningState(false);
    modal.style.display = 'flex';
    scrollModalToTop('voice-modal');
}

function closeVoiceModal() {
    blurActiveElement();
    stopVoiceRecognition();
    const modal = document.getElementById('voice-modal');
    if (modal) modal.style.display = 'none';
    lastScanTime = Date.now();
}

function startVoiceSession(isRetry = false) {
    const statusEl = document.getElementById('voice-status-text');
    const inp = document.getElementById('voice-transcript-input');
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
        setVoiceListeningState(false);
        if (statusEl) statusEl.innerText = '⚠️ Váš prehliadač nepodporuje rozpoznávanie reči. Napíšte príkaz ručne nižšie.';
        if (inp) inp.focus();
        return;
    }

    if (voiceRetryCount >= 99) return;
    if (!isRetry) {
        voiceRetryCount = 0;
    }

    if (voiceRecognition) {
        const oldRec = voiceRecognition;
        voiceRecognition = null;
        try { oldRec.abort(); } catch (e) {}
        try { oldRec.stop(); } catch (e) {}
    }

    try {
        const rec = new SpeechRec();
        voiceRecognition = rec;
        rec.lang = 'sk-SK';
        rec.interimResults = true;
        rec.continuous = false;
        rec.maxAlternatives = 1;

        let gotFinalResult = false;
        let gotAnySpeech = false;
        let retryScheduled = false;
        voiceStartTimestamp = Date.now();

        rec.onstart = () => {
            if (voiceRecognition !== rec) return;
            voiceStartTimestamp = Date.now();
            setVoiceListeningState(true);
            if (statusEl) statusEl.innerText = '🎧 Počúvam... hovorte po slovensky.';
        };

        rec.onresult = (event) => {
            if (voiceRecognition !== rec) return;
            let interimTranscript = '';
            let finalTranscript = '';
            for (let i = 0; i < event.results.length; i++) {
                const res = event.results[i];
                const txt = res[0]?.transcript || '';
                if (res.isFinal) {
                    finalTranscript += txt;
                } else {
                    interimTranscript += txt;
                }
            }
            const combined = (finalTranscript || interimTranscript).trim();
            if (combined) {
                gotAnySpeech = true;
                if (inp) inp.value = combined;
            }
            if (finalTranscript.trim() && !gotFinalResult) {
                gotFinalResult = true;
                voiceRecognition = null;
                try { rec.stop(); } catch (e) {}
                setVoiceListeningState(false);
                if (statusEl) statusEl.innerText = '⏳ Spracúvam príkaz cez Gemini AI...';
                executeVoiceCommand();
            }
        };

        rec.onerror = (event) => {
            if (voiceRecognition !== rec) return;
            const elapsed = Date.now() - voiceStartTimestamp;
            const errCode = event?.error || '';
            if ((errCode === 'aborted' || errCode === 'no-speech') && elapsed <= 1500 && voiceRetryCount < 1 && !gotFinalResult) {
                voiceRetryCount++;
                retryScheduled = true;
                voiceRecognition = null;
                try { rec.abort(); } catch (e) {}
                if (voiceSessionTimer) clearTimeout(voiceSessionTimer);
                voiceSessionTimer = setTimeout(() => {
                    voiceSessionTimer = null;
                    if (voiceRetryCount <= 1 && isVoiceListening) {
                        startVoiceSession(true);
                    }
                }, 180);
                return;
            }
            voiceRecognition = null;
            setVoiceListeningState(false);
            if (statusEl) statusEl.innerText = `⚠️ Chyba mikrofónu (${errCode || 'neznáma'}). Skúste príkaz napísať ručne.`;
        };

        rec.onend = () => {
            if (voiceRecognition !== rec) return;
            const elapsed = Date.now() - voiceStartTimestamp;
            if (!gotFinalResult && !retryScheduled && !gotAnySpeech && elapsed <= 1200 && voiceRetryCount < 1) {
                voiceRetryCount++;
                retryScheduled = true;
                voiceRecognition = null;
                if (voiceSessionTimer) clearTimeout(voiceSessionTimer);
                voiceSessionTimer = setTimeout(() => {
                    voiceSessionTimer = null;
                    if (voiceRetryCount <= 1 && isVoiceListening) {
                        startVoiceSession(true);
                    }
                }, 180);
                return;
            }
            voiceRecognition = null;
            if (!gotFinalResult && !retryScheduled) {
                const currentVal = (inp ? inp.value : '').trim();
                setVoiceListeningState(false);
                if (currentVal && gotAnySpeech) {
                    if (statusEl) statusEl.innerText = '⏳ Spracúvam príkaz cez Gemini AI...';
                    executeVoiceCommand();
                }
            }
        };

        rec.start();
    } catch (e) {
        voiceRecognition = null;
        setVoiceListeningState(false);
        if (statusEl) statusEl.innerText = '⚠️ Nepodarilo sa spustiť mikrofón. Napíšte príkaz ručne.';
    }
}

function toggleVoiceRecognition() {
    unlockAudio();
    const statusEl = document.getElementById('voice-status-text');
    const inp = document.getElementById('voice-transcript-input');

    if (isVoiceListening) {
        stopVoiceRecognition();
        if (statusEl) statusEl.innerText = 'Nahrávanie zastavené.';
        return;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
        if (statusEl) statusEl.innerText = '⚠️ Váš prehliadač nepodporuje rozpoznávanie reči. Napíšte príkaz ručne nižšie.';
        if (inp) inp.focus();
        return;
    }

    voiceRetryCount = 0;
    setVoiceListeningState(true);
    const btn = document.getElementById('btn-voice-rec');
    if (btn) btn.innerText = '⏳ Pripravujem mikrofón...';
    if (statusEl) statusEl.innerText = '⏳ Pripravujem mikrofón...';

    if (voiceSessionTimer) clearTimeout(voiceSessionTimer);
    voiceSessionTimer = setTimeout(() => {
        voiceSessionTimer = null;
        if (voiceRetryCount < 99 && isVoiceListening) {
            startVoiceSession(false);
        }
    }, 120);
}

async function executeVoiceCommand() {
    const inp = document.getElementById('voice-transcript-input');
    const statusEl = document.getElementById('voice-status-text');
    const execBtn = document.getElementById('btn-voice-exec');
    const rawCommand = (inp ? inp.value : '').trim();

    if (!rawCommand) {
        playBeep('ERR');
        if (statusEl) statusEl.innerText = '⚠️ Najprv povedzte alebo napíšte príkaz.';
        return;
    }

    const geminiKey = (cloudConfig.geminiKey || '').trim();
    if (!geminiKey) {
        playBeep('ERR');
        if (statusEl) statusEl.innerText = '⚠️ Najprv zadajte Gemini API kľúč v • SPRÁVA → ☁️ Cloud.';
        showToast('⚠️ Chýba Gemini API kľúč v ☁️ Cloud');
        return;
    }

    stopVoiceRecognition();
    if (execBtn) execBtn.disabled = true;
    if (statusEl) statusEl.innerText = '⏳ Gemini AI analyzuje príkaz...';

    const activeStockSummary = Object.keys(inventory)
        .filter(k => (Number(inventory[k]?.qty) || 0) > 0)
        .map(k => `#${inventory[k].itemNumber || ''}: ${inventory[k].name || ''} (${inventory[k].qty} ks)`)
        .join('\n');

    const promptText = `Si hlasový asistent pre aplikáciu Zásobáreň (domáca chladnička, špajza, lekárnička, dielňa, pivnica). Používateľ hovorí po slovensky, ale názvy produktov v zásobárni môžu byť v slovenčine, češtine (vrátane písmena ř) aj v angličtine.

Zoznam aktuálnych položiek v zásobárni:
${activeStockSummary || '(prázdna zásobáreň)'}

Analyzuj príkaz používateľa a vráť VÝHRADNE čistý validný JSON bez markdown značiek (\`\`\`json ani \`\`\`) v tvare:
{"action": "SHOP_ADD" | "STOCK_ADD" | "OPEN_ITEM" | "CONSUME_ITEM" | "SEARCH", "matchedNumbers": [], "items": [{"name": "...", "qty": 1, "days": null}]}

Pravidlá:
- "SHOP_ADD": ak chce pridať niečo do nákupného zoznamu / kúpiť / dopísať na nákup (napr. "pridaj do nákupu maslo", "kúpiť chlieb"). Do "items" uveď názvy v základnom tvare a "qty" (predvolene 1).
- "STOCK_ADD": ak chce priamo vložiť / uložiť novú položku do aktuálnej zásobárne (napr. "uložil som dva vrtáky", "pridaj do zásob kladivo", "vlož do zásobárne zimné topánky"). Do "items" uveď názvy s veľkým začiatočným písmenom v nominatíve (jednotné číslo pre 1 ks, množné pre viac ks) a počet "qty" (predvolene 1).
- "OPEN_ITEM": ak chce označiť existujúci produkt ako otvorený ALEBO nastavuje počet dní trvanlivosti po otvorení (napr. "otvoril som džem na 5 dní", "položka 53 na 10 dní", "kvapky vydržia 30 dní"). Do "days" daj počet dní (celé číslo alebo null) a do "matchedNumbers" vlož poradové čísla # zo zoznamu vyššie, ktoré zodpovedajú hľadanému produktu (aj pri preklade SK <-> CZ / EN, skloňovaní alebo zadaní čísla položky).
- "CONSUME_ITEM": ak chce minúť / spotrebovať / zlikvidovať existujúci produkt zo zásob (bez nastavovania dní otvorenia). Do "matchedNumbers" vlož zodpovedajúce poradové čísla # zo zoznamu vyššie a do "items[0].qty" uveď počet kusov (predvolene 1).
- "SEARCH": ak chce niečo nájsť / vyhľadať. Do "items[0].name" daj hľadaný výraz a do "matchedNumbers" prípadné zhody zo zoznamu.

Príkaz používateľa: "${rawCommand}"`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(geminiKey)}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: promptText }] }]
            })
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            const errMsg = data?.error?.message || `HTTP ${response.status}`;
            throw new Error(errMsg);
        }

        let rawReply = (data?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
        rawReply = rawReply.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
        const parsed = JSON.parse(rawReply);

        const action = parsed?.action;
        const items = Array.isArray(parsed?.items) ? parsed.items : [];
        const matchedNums = Array.isArray(parsed?.matchedNumbers)
            ? parsed.matchedNumbers.map(n => parseInt(String(n).replace(/\D/g, ''), 10)).filter(n => Number.isFinite(n) && n > 0)
            : [];

        if (action === 'SHOP_ADD') {
            if (!items.length) {
                playBeep('ERR');
                if (statusEl) statusEl.innerText = '⚠️ Nepodarilo sa rozpoznať položky do nákupu.';
                return;
            }
            items.forEach(it => {
                const itemName = String(it?.name || '').trim();
                if (itemName) {
                    const q = Math.max(1, parseInt(it?.qty, 10) || 1);
                    addItemToShoppingList('', itemName, q, true);
                }
            });
            playBeep('IN');
            closeVoiceModal();
            showToast(`🛒 Pridané do nákupu (${items.length})`);
            return;
        }

        if (action === 'STOCK_ADD') {
            if (!items.length) {
                playBeep('ERR');
                if (statusEl) statusEl.innerText = '⚠️ Nepodarilo sa rozpoznať položky na uloženie.';
                return;
            }
            let lastCreatedKey = null;
            let addedCount = 0;
            items.forEach(it => {
                const cleanName = String(it?.name || '').trim();
                if (cleanName) {
                    const q = Math.max(1, parseInt(it?.qty, 10) || 1);
                    const slug = cleanName.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '_');
                    const storageCode = `BEZ-EAN-${slug || ('POLOZKA_' + nextItemNumber)}`;
                    lastCreatedKey = createNewBatchRecord(storageCode, cleanName, q, '', null, false, '', formatLocalDate(new Date()));
                    addedCount++;
                }
            });
            if (addedCount > 0 && lastCreatedKey) {
                playBeep('IN');
                closeVoiceModal();
                showToast(`✅ Pridané do zásob (${addedCount})`);
                highlightAndSaveItem(lastCreatedKey);
            } else {
                playBeep('ERR');
                if (statusEl) statusEl.innerText = '⚠️ Nepodarilo sa uložiť žiadnu položku.';
            }
            return;
        }

        const firstItem = items[0] || {};
        const queryName = String(firstItem.name || '').trim();

        if (action === 'SEARCH') {
            closeVoiceModal();
            const searchInp = document.getElementById('search-input');
            if (searchInp) {
                searchInp.value = queryName;
                renderInventory();
            }
            const listEl = document.getElementById('inv-list');
            if (queryName && listEl && listEl.children.length === 0) {
                openGlobalSearchModal();
            }
            return;
        }

        if (action === 'OPEN_ITEM' || action === 'CONSUME_ITEM') {
            const activeKeys = Object.keys(inventory).filter(k => (Number(inventory[k]?.qty) || 0) > 0);
            let matches = [];

            if (matchedNums.length > 0) {
                matches = activeKeys.filter(k => matchedNums.includes(Number(inventory[k]?.itemNumber)));
            }

            if (matches.length === 0 && queryName) {
                const normQuery = normalizeForVoiceSearch(queryName);
                const stem = normQuery.length > 4 ? normQuery.slice(0, -1) : normQuery;
                matches = activeKeys.filter(k => normalizeForVoiceSearch(inventory[k]?.name).includes(normQuery));
                if (matches.length === 0 && stem !== normQuery) {
                    matches = activeKeys.filter(k => normalizeForVoiceSearch(inventory[k]?.name).includes(stem));
                }
            }

            if (matches.length === 0) {
                playBeep('ERR');
                const notFoundLabel = queryName || rawCommand;
                showToast(`❌ Položka "${notFoundLabel}" sa v zásobárni nenašla`);
                if (statusEl) statusEl.innerText = `❌ Položka "${notFoundLabel}" sa nenašla.`;
                return;
            }

            closeVoiceModal();

            if (action === 'OPEN_ITEM') {
                const days = (firstItem.days !== null && firstItem.days !== undefined) ? parseAfterOpenDays(firstItem.days) : null;
                if (matches.length === 1 && days !== null) {
                    const key = matches[0];
                    const item = inventory[key];
                    const todayIso = formatLocalDate(new Date());
                    item.opened = true;
                    item.openedDate = todayIso;
                    item.afterOpenDays = days;
                    item.expiry = calculateDateAfterDaysFrom(todayIso, days);
                    item.updatedAt = Date.now();
                    item.updatedTime = new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });
                    playBeep('IN');
                    showToast(`🟡 Otvorené: ${item.name} (${days} dní)`);
                    highlightAndSaveItem(key);
                } else {
                    playBeep('OUT');
                    openBatchSelectModal(matches, queryName || inventory[matches[0]]?.name || rawCommand);
                    if (selectedBatchKey) {
                        openBatchOpenEditor(selectedBatchKey);
                    }
                }
                return;
            }

            if (action === 'CONSUME_ITEM') {
                const requestedQty = parseInt(firstItem.qty, 10) || 1;
                const hasExplicitQty = requestedQty > 1 || /\d|jed|dv|tri|styri|pat|sest|sedem|osem|devat|desat/i.test(normalizeForVoiceSearch(rawCommand));
                if (matches.length === 1 && hasExplicitQty) {
                    const targetKey = matches[0];
                    const availQty = Math.max(1, Number(inventory[targetKey]?.qty) || 1);
                    deductFromBatch(targetKey, Math.min(availQty, Math.max(1, requestedQty)));
                } else {
                    playBeep('OUT');
                    openBatchSelectModal(matches, queryName || inventory[matches[0]]?.name || rawCommand);
                }
                return;
            }
        }

        playBeep('ERR');
        if (statusEl) statusEl.innerText = '⚠️ Nerozpoznaná akcia. Skúste príkaz formulovať inak.';
    } catch (err) {
        playBeep('ERR');
        if (statusEl) statusEl.innerText = `⚠️ Chyba AI: ${err.message || 'Nepodarilo sa spracovať príkaz'}`;
    } finally {
        if (execBtn) execBtn.disabled = false;
    }
}

function openGlobalSearchModal() {
    const modal = document.getElementById('global-search-modal');
    const inp = document.getElementById('global-search-input');
    const mainSearch = document.getElementById('search-input');
    if (!modal || !inp) return;
    inp.value = mainSearch ? mainSearch.value : '';
    modal.style.display = 'flex';
    renderGlobalSearchResults();
    scrollModalToTop('global-search-modal');
    setTimeout(() => inp.focus(), 50);
}

function closeGlobalSearchModal() {
    blurActiveElement();
    const modal = document.getElementById('global-search-modal');
    if (modal) modal.style.display = 'none';
    lastScanTime = Date.now();
}

function renderGlobalSearchResults() {
    const resultsEl = document.getElementById('global-search-results');
    const inp = document.getElementById('global-search-input');
    if (!resultsEl || !inp) return;

    const query = inp.value.trim().toLowerCase();
    if (!query) {
        resultsEl.innerHTML = `<div style="font-size:0.86rem; color:var(--text-muted); text-align:center; padding:18px;">Zadajte hľadaný názov alebo kód...</div>`;
        return;
    }

    const currentRoomId = getCurrentRoomId();
    const visibleRooms = ensureRoomInList(currentRoomId).filter(r => r.visible !== false);
    const matches = [];

    visibleRooms.forEach(r => {
        let roomInv = {};
        if (r.id === currentRoomId) {
            roomInv = inventory;
        } else {
            let rawInv = {};
            try {
                rawInv = JSON.parse(localStorage.getItem(getStorageKeys(r.id).inventory)) || {};
            } catch (e) {
                rawInv = {};
            }
            roomInv = migrateInventoryData(rawInv, 1).inventory;
        }

        Object.keys(roomInv).forEach(batchKey => {
            const item = roomInv[batchKey];
            if (!item || (Number(item.qty) || 0) <= 0) return;

            const storedDays = getStoredAfterOpenDays(item);
            const daysStr = storedDays !== '' ? `po otvorení ${storedDays} dní` : '';
            const eanStr = getItemEan(batchKey, item).toLowerCase();
            const numStr = item.itemNumber ? `#${item.itemNumber}` : '';
            const isMatch = (item.name || '').toLowerCase().includes(query) ||
                daysStr.includes(query) ||
                (item.afterOpenNote || '').toLowerCase().includes(query) ||
                eanStr.includes(query) ||
                numStr.includes(query) ||
                batchKey.toLowerCase().includes(query);

            if (isMatch) {
                matches.push({
                    roomId: r.id,
                    roomLabel: r.label || r.id,
                    batchKey,
                    item
                });
            }
        });
    });

    if (matches.length === 0) {
        resultsEl.innerHTML = `<div style="font-size:0.86rem; color:var(--text-muted); text-align:center; padding:18px;">❌ Žiadne položky sa nenašli v žiadnej zásobárni.</div>`;
        return;
    }

    resultsEl.innerHTML = '';
    matches.forEach(m => {
        const { roomId, roomLabel, batchKey, item } = m;
        const qty = Number(item.qty) || 0;
        const expBadge = item.expiry
            ? getExpiryBadgeHtml(item.expiry)
            : '<span class="badge badge-exp-ok">Bez dátumu spotreby</span>';

        const row = document.createElement('div');
        row.className = 'batch-btn';
        row.onclick = () => {
            closeGlobalSearchModal();
            if (roomId !== getCurrentRoomId()) {
                onFridgeSwitch(roomId);
            }
            highlightAndSaveItem(batchKey);
        };

        row.innerHTML = `
            <div class="batch-btn-info">
                <div class="batch-btn-title">${escapeHtml(item.name || 'Produkt')}</div>
                <div class="batch-btn-meta">
                    <span class="badge" style="background:#1e3a8a; color:#dbeafe;">🏠 ${escapeHtml(roomLabel)}</span>
                    ${item.itemNumber ? `<span class="badge badge-num">#${escapeHtml(String(item.itemNumber))}</span>` : ''}
                    ${expBadge}
                </div>
            </div>
            <div class="batch-btn-qty">${qty} ks</div>
        `;
        resultsEl.appendChild(row);
    });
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

async function handleCloudQrDecoded(rawText, fromCamera = true) {
    const now = Date.now();
    const cleanText = String(rawText || '')
        .replace(/[\u200B-\u200D\uFEFF]/g, '')
        .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
        .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
        .trim();
    if (!cleanText) return;
    if (fromCamera) {
        if ((now - lastScanTime) < ANY_CODE_COOLDOWN_MS) return;
        if (cleanText === lastScannedEan && (now - lastScanTime) < SAME_CODE_COOLDOWN_MS) return;
        lastScanTime = now;
        lastScannedEan = cleanText;
        resetCameraInactivityTimer();
    }

    let parsedObj = null;
    try {
        if (/^FC1:/i.test(cleanText)) {
            const b64Clean = cleanText.slice(4).replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
            parsedObj = JSON.parse(atob(b64Clean));
        } else {
            parsedObj = JSON.parse(cleanText);
        }
    } catch (e) {
        parsedObj = null;
    }

    if (parsedObj && typeof parsedObj === 'object' && parsedObj.fridgeCloudEnc === 1 && parsedObj.salt && parsedObj.iv && parsedObj.data) {
        pendingEncryptedCloudPayload = parsedObj;
        playBeep('IN');
        await closeBuyCameraOverlay(false);
        document.getElementById('cloud-pin-unlock-input').value = '';
        document.getElementById('cloud-pin-unlock-error').style.display = 'none';
        document.getElementById('cloud-pin-unlock-modal').style.display = 'flex';
        scrollModalToTop('cloud-pin-unlock-modal');
        setTimeout(() => document.getElementById('cloud-pin-unlock-input').focus(), 50);
        return;
    }

    if (!parsedObj || typeof parsedObj !== 'object' || parsedObj.fridgeCloudSync !== 1) {
        playBeep('ERR');
        updateStatus('⚠️ Neplatný QR kód', 'Prečítané: ' + cleanText.slice(0, 36));
        showToast('⚠️ Neplatný QR / textový kód pre Cloud');
        return;
    }

    applyDecodedCloudSettings(parsedObj);
    playBeep('IN');
    await closeBuyCameraOverlay(false);
    showToast('✅ Cloud nastavenia načítané z QR kódu');
    updateStatus('✅ Cloud nastavenia načítané z QR kódu', 'Skontrolujte údaje a stlačte Pripojiť', true);
}

async function scanCloudQrFromImageFile(event) {
    const file = event?.target?.files?.[0];
    if (event?.target) event.target.value = '';
    if (!file) return;

    let objectUrl = '';
    let tempScanner = null;
    try {
        objectUrl = URL.createObjectURL(file);
        const img = await new Promise((resolve, reject) => {
            const image = new Image();
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = objectUrl;
        });

        const maxSide = 900;
        const scale = Math.min(1, maxSide / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round((img.width || 1) * scale));
        const h = Math.max(1, Math.round((img.height || 1) * scale));

        const canvas = document.getElementById('ocr-canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));
        const resizedFile = new File([blob], 'qr.jpg', { type: 'image/jpeg' });

        tempScanner = new Html5Qrcode('qr-file-temp-reader', {
            useBarCodeDetectorIfSupported: true,
            formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE]
        });
        const decodedText = await tempScanner.scanFile(resizedFile, false);
        if (decodedText) {
            await handleCloudQrDecoded(decodedText, false);
        }
    } catch (err) {
        playBeep('ERR');
        showToast('❌ QR kód sa v obrázku nepodarilo prečítať');
    } finally {
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        if (tempScanner) {
            try { tempScanner.clear(); } catch (e) {}
        }
    }
}

function closeCloudPinUnlockModal() {
    blurActiveElement();
    pendingEncryptedCloudPayload = null;
    document.getElementById('cloud-pin-unlock-modal').style.display = 'none';
}

async function unlockEncryptedCloudQr() {
    const pin = document.getElementById('cloud-pin-unlock-input').value.trim();
    const errEl = document.getElementById('cloud-pin-unlock-error');
    if (!/^\d{4}$/.test(pin) || !pendingEncryptedCloudPayload) {
        errEl.style.display = 'block';
        playBeep('ERR');
        return;
    }

    try {
        const decrypted = await decryptCloudPayloadWithPin(pendingEncryptedCloudPayload, pin);
        applyDecodedCloudSettings(decrypted);
        pendingEncryptedCloudPayload = null;
        document.getElementById('cloud-pin-unlock-modal').style.display = 'none';
        playBeep('IN');
        showToast('✅ Cloud nastavenia odomknuté a načítané');
        updateStatus('✅ Cloud nastavenia odomknuté a načítané', 'Skontrolujte údaje a stlačte Pripojiť', true);
    } catch (e) {
        errEl.style.display = 'block';
        playBeep('ERR');
    }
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

function csvCell(val) {
    return '"' + String(val ?? '').replace(/"/g, '""') + '"';
}

function openReportWindow(title, headerTitle, metaLine, bodyHtml, csvContent, csvFileName, isLandscape = false) {
    const reportWin = window.open('', '_blank');
    if (!reportWin) {
        updateStatus('⚠️ Povoľte vyskakovacie okná', 'Prehliadač zablokoval otvorenie novej karty', true);
        return;
    }

    const nowStr = new Date().toLocaleString('sk-SK');
    const safeJsonCsv = JSON.stringify(csvContent).replace(/<\/script/gi, '<\\/script');
    const safeJsonFilename = JSON.stringify(csvFileName).replace(/<\/script/gi, '<\\/script');

    const reportHtml = `<!DOCTYPE html>
<html lang="sk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(title)}</title>
    <style>
        * { box-sizing: border-box; }
        body {
            margin: 0;
            padding: 20px;
            background: #ffffff;
            color: #111111;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
            line-height: 1.4;
        }
        .container { max-width: 1120px; margin: 0 auto; }
        .no-print {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 20px;
            padding-bottom: 14px;
            border-bottom: 1px solid #e5e7eb;
        }
        .action-btn {
            border: 1px solid #d1d5db;
            background: #f9fafb;
            color: #111111;
            padding: 10px 16px;
            border-radius: 8px;
            font-size: 0.95rem;
            font-weight: 700;
            cursor: pointer;
        }
        .action-btn.primary { background: #16a34a; border-color: #16a34a; color: #ffffff; }
        .action-btn.secondary { background: #2563eb; border-color: #2563eb; color: #ffffff; }
        .report-header { margin-bottom: 18px; }
        .report-header h1 { margin: 0 0 6px 0; font-size: 1.45rem; letter-spacing: 0.01em; }
        .report-meta { color: #374151; font-size: 0.95rem; display: flex; flex-wrap: wrap; gap: 8px 20px; }
        .table-wrap { width: 100%; overflow-x: auto; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 0.88rem; }
        th, td { border: 1px solid #d1d5db; padding: 7px 9px; text-align: left; vertical-align: top; }
        th { background: #f3f4f6; font-weight: 700; white-space: nowrap; }
        tr:nth-child(even) td { background: #fafafa; }
        .opened-row td { font-weight: 700; }
        .expired-date { color: #dc2626; font-weight: 700; }
        .num-col { white-space: nowrap; font-variant-numeric: tabular-nums; }
        .ean-col { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8rem; color: #4b5563; word-break: break-all; }
        .empty-msg { text-align: center; color: #6b7280; padding: 16px; }
        .sub-heading { margin: 24px 0 10px 0; font-size: 1.08rem; color: #374151; }
        .empty-table { opacity: 0.82; }
        .check-col { text-align: center; font-size: 1.15rem; width: 60px; }
        @media (max-width: 600px) {
            body { padding: 12px; }
            th, td { padding: 5px 6px; font-size: 0.8rem; }
            .action-btn { width: 100%; }
        }
        @media print {
            ${isLandscape ? '@page { size: landscape; margin: 10mm; }' : '@page { size: portrait; margin: 12mm; }'}
            .no-print { display: none !important; }
            body { padding: 0; }
            th { background: #eeeeee !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="no-print">
            <button type="button" class="action-btn primary" onclick="window.print()">🖨️ Uložiť ako PDF / Tlačiť</button>
            <button type="button" class="action-btn secondary" onclick="downloadExcelCsv()">📊 Stiahnuť pre Excel (.csv)</button>
            <input type="text" placeholder="🔍 Filtrovať v zostave..." oninput="filterReportTable(this.value)" style="padding:9px 12px; border:1px solid #d1d5db; border-radius:8px; font-size:0.92rem; min-width:210px;">
        </div>

        <div class="report-header">
            <h1>${escapeHtml(headerTitle)}</h1>
            <div class="report-meta">
                <span><strong>Vygenerované:</strong> ${escapeHtml(nowStr)}</span>
                <span><strong>Súhrn:</strong> ${escapeHtml(metaLine)}</span>
            </div>
        </div>

        ${bodyHtml}
    </div>

    <script>
        const _csvContent = ${safeJsonCsv};
        const _csvFileName = ${safeJsonFilename};
        function downloadExcelCsv() {
            const blob = new Blob([_csvContent], { type: 'text/csv;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = _csvFileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
        function filterReportTable(q) {
            const term = String(q || '').trim().toLowerCase();
            document.querySelectorAll('tbody tr').forEach(tr => {
                if (tr.querySelector('.empty-msg')) return;
                tr.style.display = (!term || tr.innerText.toLowerCase().includes(term)) ? '' : 'none';
            });
        }
    <\/script>
</body>
</html>`;

    reportWin.document.open();
    reportWin.document.write(reportHtml);
    reportWin.document.close();
}

function exportFridgeStatus() {
    const roomId = getCurrentRoomId();
    const fridgeName = getCurrentRoomLabel();
    const sortBy = document.getElementById('sort-select').value;
    const query = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
    const allKeys = Object.keys(inventory);

    const matchesCurrentFilter = (code) => {
        if (!query) return true;
        const item = inventory[code];
        const storedDays = getStoredAfterOpenDays(item);
        const daysStr = storedDays !== '' ? `po otvorení ${storedDays} dní` : '';
        const eanStr = getItemEan(code, item).toLowerCase();
        const numStr = item.itemNumber ? `#${item.itemNumber}` : '';
        return (item.name || '').toLowerCase().includes(query) ||
            daysStr.includes(query) ||
            (item.afterOpenNote || '').toLowerCase().includes(query) ||
            eanStr.includes(query) ||
            numStr.includes(query) ||
            code.toLowerCase().includes(query);
    };

    const matchingKeys = allKeys.filter(matchesCurrentFilter);
    const activeKeys = matchingKeys.filter(k => (Number(inventory[k].qty) || 0) > 0);
    const emptyKeys = hideEmptyItems ? [] : matchingKeys.filter(k => (Number(inventory[k].qty) || 0) <= 0);

    const activeTypes = activeKeys.length;
    const totalPieces = activeKeys.reduce((sum, k) => sum + (Number(inventory[k].qty) || 0), 0);

    activeKeys.sort((a, b) => compareInventoryKeys(a, b, sortBy));
    emptyKeys.sort((a, b) => compareInventoryKeys(a, b, sortBy));

    const getRowData = (code) => {
        const item = inventory[code];
        const numText = item.itemNumber ? `#${item.itemNumber}` : '—';
        const name = item.name || `Produkt (${getItemEan(code, item)})`;
        const initQty = getItemInitialQty(item);
        const qty = Number(item.qty) || 0;
        const consumed = Math.max(0, initQty - qty);
        const expText = item.expiry ? formatFullDateSk(item.expiry) : '—';
        const expState = getExpiryState(item.expiry);
        const stateText = item.opened ? 'OTVORENÉ' : 'Zatvorené';
        const addedIso = getAddedDateIso(item);
        const addedText = addedIso ? formatFullDateSk(addedIso) : '—';
        const openedText = (item.opened && item.openedDate) ? formatFullDateSk(item.openedDate) : '—';
        const depletedText = (qty === 0 && item.updatedAt) ? formatFullDateSk(item.updatedAt) : '—';
        const days = getStoredAfterOpenDays(item);
        const afterOpenText = days !== '' ? String(days) : '—';
        const eanText = getItemEan(code, item);

        return {
            numText, name, initQty, consumed, qty, expText, expState,
            isOpened: !!item.opened, stateText, addedText, openedText,
            depletedText, afterOpenText, eanText
        };
    };

    const filterPrefix = query ? `Filter: "${query}" • ` : '';
    const emptyMetaSuffix = !hideEmptyItems ? ` • Minuté poradia: ${emptyKeys.length}` : '';
    const metaSummary = `${filterPrefix}Spolu poradí: ${activeTypes} • Spolu kusov: ${totalPieces}${emptyMetaSuffix}`;

    const nowStr = new Date().toLocaleString('sk-SK');
    const csvLines = [
        `${csvCell('Zásobáreň:')};${csvCell(fridgeName)};${csvCell('Vygenerované:')};${csvCell(nowStr)}`,
        `${csvCell('Súhrn:')};${csvCell(metaSummary)}`,
        '',
        [
            csvCell('Por. č.'),
            csvCell('Názov produktu'),
            csvCell('Kúpené'),
            csvCell('Spotrebované'),
            csvCell('Zostáva'),
            csvCell('Spotreba'),
            csvCell('Stav'),
            csvCell('Dátum nákupu'),
            csvCell('Dátum otvorenia'),
            csvCell('Dátum likvidácie'),
            csvCell('Po otvorení (dni)'),
            csvCell('EAN kód')
        ].join(';')
    ];

    const pushCsvRow = (code) => {
        const d = getRowData(code);
        csvLines.push([
            csvCell(d.numText === '—' ? '' : d.numText),
            csvCell(d.name),
            csvCell(`${d.initQty} ks`),
            csvCell(`${d.consumed} ks`),
            csvCell(`${d.qty} ks`),
            csvCell(d.expText === '—' ? '' : d.expText),
            csvCell(d.stateText),
            csvCell(d.addedText === '—' ? '' : d.addedText),
            csvCell(d.openedText === '—' ? '' : d.openedText),
            csvCell(d.depletedText === '—' ? '' : d.depletedText),
            csvCell(d.afterOpenText === '—' ? '' : d.afterOpenText),
            csvCell(d.eanText)
        ].join(';'));
    };

    activeKeys.forEach(pushCsvRow);
    if (!hideEmptyItems) {
        emptyKeys.forEach(pushCsvRow);
    }

    const csvContent = '\uFEFF' + csvLines.join('\r\n');
    const csvFileName = `stav-zasob-${roomId}-${new Date().toISOString().slice(0, 10)}.csv`;

    const renderHtmlRows = (keys) => {
        if (!keys.length) {
            return `<tr><td colspan="12" class="empty-msg">Žiadne položky</td></tr>`;
        }
        return keys.map(code => {
            const d = getRowData(code);
            const rowClass = d.isOpened ? ' class="opened-row"' : '';
            const expClass = d.expState === 'expired' ? ' class="expired-date"' : '';
            return `<tr${rowClass}>
                <td class="num-col">${escapeHtml(d.numText)}</td>
                <td>${escapeHtml(d.name)}</td>
                <td class="num-col">${d.initQty} ks</td>
                <td class="num-col">${d.consumed} ks</td>
                <td class="num-col"><strong>${d.qty} ks</strong></td>
                <td${expClass}>${escapeHtml(d.expText)}</td>
                <td>${escapeHtml(d.stateText)}</td>
                <td class="num-col">${escapeHtml(d.addedText)}</td>
                <td class="num-col">${escapeHtml(d.openedText)}</td>
                <td class="num-col">${escapeHtml(d.depletedText)}</td>
                <td class="num-col">${escapeHtml(d.afterOpenText)}</td>
                <td class="ean-col">${escapeHtml(d.eanText)}</td>
            </tr>`;
        }).join('');
    };

    const tableHeader = `
        <thead>
            <tr>
                <th>Por. č.</th>
                <th>Názov produktu</th>
                <th>Kúpené</th>
                <th>Spotrebované</th>
                <th>Zostáva</th>
                <th>Spotreba</th>
                <th>Stav</th>
                <th>Dátum nákupu</th>
                <th>Dátum otvorenia</th>
                <th>Dátum likvidácie</th>
                <th>Po otvorení (dni)</th>
                <th>EAN kód</th>
            </tr>
        </thead>`;

    const bodyHtml = `
        <div class="table-wrap">
            <table>
                ${tableHeader}
                <tbody>${renderHtmlRows(activeKeys)}</tbody>
            </table>
        </div>
        ${(!hideEmptyItems && emptyKeys.length > 0) ? `
            <h2 class="sub-heading">Minuté položky (0 ks)</h2>
            <div class="table-wrap">
                <table class="empty-table">
                    ${tableHeader}
                    <tbody>${renderHtmlRows(emptyKeys)}</tbody>
                </table>
            </div>
        ` : ''}
    `;

    openReportWindow(
        `Stav zásob: ${fridgeName}`,
        `STAV ZÁSOB: ${fridgeName}`,
        metaSummary,
        bodyHtml,
        csvContent,
        csvFileName,
        true
    );
    updateStatus('📋 Stav zásob otvorený v novej karte', 'Môžete uložiť ako PDF alebo Excel', true);
}

function exportAlertsReport() {
    const roomId = getCurrentRoomId();
    const fridgeName = getCurrentRoomLabel();
    const { expiredKeys, soonKeys, openedKeys, total } = getAlertBuckets();

    const nowStr = new Date().toLocaleString('sk-SK');
    const csvLines = [
        `${csvCell('Zásobáreň:')};${csvCell(fridgeName)};${csvCell('Vygenerované:')};${csvCell(nowStr)}`,
        `${csvCell('Rizikové položky:')};${total}`,
        '',
        [
            csvCell('Kategória'),
            csvCell('Por. č.'),
            csvCell('Názov produktu'),
            csvCell('Zostáva (ks)'),
            csvCell('Spotreba'),
            csvCell('Stav'),
            csvCell('Dátum otvorenia'),
            csvCell('Po otvorení (dni)'),
            csvCell('EAN kód')
        ].join(';')
    ];

    const buildSection = (catLabel, keys) => {
        if (!keys.length) return '';
        const rowsHtml = keys.map(code => {
            const item = inventory[code];
            const numText = item.itemNumber ? `#${item.itemNumber}` : '—';
            const name = item.name || 'Produkt';
            const qty = Number(item.qty) || 0;
            const expText = item.expiry ? formatFullDateSk(item.expiry) : '—';
            const stateText = item.opened ? 'OTVORENÉ' : 'Zatvorené';
            const openedText = (item.opened && item.openedDate) ? formatFullDateSk(item.openedDate) : '—';
            const days = getStoredAfterOpenDays(item);
            const afterOpenText = days !== '' ? String(days) : '—';
            const eanText = getItemEan(code, item);

            csvLines.push([
                csvCell(catLabel),
                csvCell(numText === '—' ? '' : numText),
                csvCell(name),
                qty,
                csvCell(expText === '—' ? '' : expText),
                csvCell(stateText),
                csvCell(openedText === '—' ? '' : openedText),
                csvCell(afterOpenText === '—' ? '' : afterOpenText),
                csvCell(eanText)
            ].join(';'));

            return `<tr${item.opened ? ' class="opened-row"' : ''}>
                <td class="num-col">${escapeHtml(numText)}</td>
                <td>${escapeHtml(name)}</td>
                <td class="num-col">${qty} ks</td>
                <td${getExpiryState(item.expiry) === 'expired' ? ' class="expired-date"' : ''}>${escapeHtml(expText)}</td>
                <td>${escapeHtml(stateText)}</td>
                <td class="num-col">${escapeHtml(openedText)}</td>
                <td class="num-col">${escapeHtml(afterOpenText)}</td>
                <td class="ean-col">${escapeHtml(eanText)}</td>
            </tr>`;
        }).join('');

        return `
            <h2 class="sub-heading">${escapeHtml(catLabel)} (${keys.length})</h2>
            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Por. č.</th>
                            <th>Názov produktu</th>
                            <th>Zostáva (ks)</th>
                            <th>Spotreba</th>
                            <th>Stav</th>
                            <th>Dátum otvorenia</th>
                            <th>Po otvorení (dni)</th>
                            <th>EAN kód</th>
                        </tr>
                    </thead>
                    <tbody>${rowsHtml}</tbody>
                </table>
            </div>
        `;
    };

    const bodyHtml = total === 0
        ? `<p class="empty-msg">✅ Všetko v poriadku! V zásobárni ${escapeHtml(fridgeName)} momentálne nič nekončí ani nie je otvorené.</p>`
        : buildSection('🔴 Po záruke', expiredKeys) +
          buildSection('🟠 Končí dnes alebo do 3 dní', soonKeys) +
          buildSection('🟡 Otvorené balenia', openedKeys);

    openReportWindow(
        `Na spotrebu: ${fridgeName}`,
        `ZOSTAVA NA SPOTREBU: ${fridgeName}`,
        `Po záruke: ${expiredKeys.length} • Končí čoskoro: ${soonKeys.length} • Otvorené: ${openedKeys.length}`,
        bodyHtml,
        '\uFEFF' + csvLines.join('\r\n'),
        `na-spotrebu-${roomId}-${new Date().toISOString().slice(0, 10)}.csv`,
        false
    );
    updateStatus('🔔 Zostava na spotrebu otvorená', 'Môžete uložiť ako PDF alebo Excel', true);
}

function exportShoppingReport() {
    const roomId = getCurrentRoomId();
    const fridgeName = getCurrentRoomLabel();
    const nowStr = new Date().toLocaleString('sk-SK');
    const totalQty = shoppingList.reduce((sum, it) => sum + (Number(it.qty) || 1), 0);

    const csvLines = [
        `${csvCell('Zásobáreň:')};${csvCell(fridgeName)};${csvCell('Vygenerované:')};${csvCell(nowStr)}`,
        `${csvCell('Položiek:')};${shoppingList.length};${csvCell('Kusov spolu:')};${totalQty}`,
        '',
        [
            csvCell('Kúpené'),
            csvCell('Názov položky'),
            csvCell('Počet (ks)'),
            csvCell('EAN kód')
        ].join(';')
    ];

    const rowsHtml = shoppingList.length === 0
        ? `<tr><td colspan="4" class="empty-msg">Nákupný zoznam je prázdny</td></tr>`
        : shoppingList.map(item => {
            const qty = Math.max(1, Number(item.qty) || 1);
            const ean = item.ean || '';
            csvLines.push([
                csvCell('[ ]'),
                csvCell(item.name),
                qty,
                csvCell(ean)
            ].join(';'));

            return `<tr>
                <td class="check-col">☐</td>
                <td><strong>${escapeHtml(item.name)}</strong></td>
                <td class="num-col">${qty} ks</td>
                <td class="ean-col">${escapeHtml(ean || '—')}</td>
            </tr>`;
        }).join('');

    const bodyHtml = `
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th class="check-col">Kúpené</th>
                        <th>Názov položky</th>
                        <th>Počet (ks)</th>
                        <th>EAN kód</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        </div>
    `;

    openReportWindow(
        `Nákupný zoznam: ${fridgeName}`,
        `NÁKUPNÝ ZOZNAM: ${fridgeName}`,
        `Položiek: ${shoppingList.length} • Kusov spolu: ${totalQty}`,
        bodyHtml,
        '\uFEFF' + csvLines.join('\r\n'),
        `nakupny-zoznam-${roomId}-${new Date().toISOString().slice(0, 10)}.csv`,
        false
    );
    updateStatus('🛒 Nákupný zoznam otvorený', 'Môžete vytlačiť alebo uložiť pre Excel', true);
}

function exportAllRoomsReport() {
    const visibleRooms = ensureRoomInList(getCurrentRoomId()).filter(r => r.visible !== false);
    const nowStr = new Date().toLocaleString('sk-SK');

    let totalBatches = 0;
    let totalPieces = 0;
    const allRows = [];

    visibleRooms.forEach(r => {
        let rawInv = {};
        try {
            rawInv = JSON.parse(localStorage.getItem(getStorageKeys(r.id).inventory)) || {};
        } catch (e) {
            rawInv = {};
        }
        const migrated = migrateInventoryData(rawInv, 1).inventory;
        const activeKeys = Object.keys(migrated).filter(k => (Number(migrated[k]?.qty) || 0) > 0);
        activeKeys.sort((a, b) => {
            const itemA = migrated[a];
            const itemB = migrated[b];
            if (!!itemA.opened !== !!itemB.opened) return itemB.opened ? 1 : -1;
            if (itemA.expiry && itemB.expiry) return itemA.expiry.localeCompare(itemB.expiry);
            if (itemA.expiry) return -1;
            if (itemB.expiry) return 1;
            return (Number(itemA.itemNumber) || 0) - (Number(itemB.itemNumber) || 0);
        });

        activeKeys.forEach(code => {
            const item = migrated[code];
            const qty = Number(item.qty) || 0;
            const initQty = getItemInitialQty(item);
            const consumed = Math.max(0, initQty - qty);
            totalBatches++;
            totalPieces += qty;

            const addedIso = getAddedDateIso(item);
            allRows.push({
                roomLabel: r.label || r.id,
                numText: item.itemNumber ? `#${item.itemNumber}` : '—',
                name: item.name || `Produkt (${getItemEan(code, item)})`,
                initQty,
                consumed,
                qty,
                expText: item.expiry ? formatFullDateSk(item.expiry) : '—',
                expState: getExpiryState(item.expiry),
                isOpened: !!item.opened,
                stateText: item.opened ? 'OTVORENÉ' : 'Zatvorené',
                addedText: addedIso ? formatFullDateSk(addedIso) : '—',
                openedText: (item.opened && item.openedDate) ? formatFullDateSk(item.openedDate) : '—',
                eanText: getItemEan(code, item)
            });
        });
    });

    const csvLines = [
        `${csvCell('Súhrn domácnosti')};${csvCell('Vygenerované:')};${csvCell(nowStr)}`,
        `${csvCell('Zásobární:')};${visibleRooms.length};${csvCell('Spolu poradí:')};${totalBatches};${csvCell('Spolu kusov:')};${totalPieces}`,
        '',
        [
            csvCell('Zásobáreň'),
            csvCell('Por. č.'),
            csvCell('Názov produktu'),
            csvCell('Kúpené'),
            csvCell('Spotrebované'),
            csvCell('Zostáva (ks)'),
            csvCell('Spotreba'),
            csvCell('Stav'),
            csvCell('Dátum nákupu'),
            csvCell('Dátum otvorenia'),
            csvCell('EAN kód')
        ].join(';')
    ];

    const rowsHtml = allRows.length === 0
        ? `<tr><td colspan="11" class="empty-msg">Žiadne aktívne zásoby v domácnosti</td></tr>`
        : allRows.map(d => {
            csvLines.push([
                csvCell(d.roomLabel),
                csvCell(d.numText === '—' ? '' : d.numText),
                csvCell(d.name),
                csvCell(`${d.initQty} ks`),
                csvCell(`${d.consumed} ks`),
                csvCell(`${d.qty} ks`),
                csvCell(d.expText === '—' ? '' : d.expText),
                csvCell(d.stateText),
                csvCell(d.addedText === '—' ? '' : d.addedText),
                csvCell(d.openedText === '—' ? '' : d.openedText),
                csvCell(d.eanText)
            ].join(';'));

            return `<tr${d.isOpened ? ' class="opened-row"' : ''}>
                <td><strong>${escapeHtml(d.roomLabel)}</strong></td>
                <td class="num-col">${escapeHtml(d.numText)}</td>
                <td>${escapeHtml(d.name)}</td>
                <td class="num-col">${d.initQty} ks</td>
                <td class="num-col">${d.consumed} ks</td>
                <td class="num-col"><strong>${d.qty} ks</strong></td>
                <td${d.expState === 'expired' ? ' class="expired-date"' : ''}>${escapeHtml(d.expText)}</td>
                <td>${escapeHtml(d.stateText)}</td>
                <td class="num-col">${escapeHtml(d.addedText)}</td>
                <td class="num-col">${escapeHtml(d.openedText)}</td>
                <td class="ean-col">${escapeHtml(d.eanText)}</td>
            </tr>`;
        }).join('');

    const bodyHtml = `
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Zásobáreň</th>
                        <th>Por. č.</th>
                        <th>Názov produktu</th>
                        <th>Kúpené</th>
                        <th>Spotrebované</th>
                        <th>Zostáva (ks)</th>
                        <th>Spotreba</th>
                        <th>Stav</th>
                        <th>Dátum nákupu</th>
                        <th>Dátum otvorenia</th>
                        <th>EAN kód</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        </div>
    `;

    openReportWindow(
        'Súhrn domácnosti: Všetky zásobárne',
        'SÚHRN DOMÁCNOSTI: VŠETKY ZÁSOBÁRNE',
        `Zásobární: ${visibleRooms.length} • Spolu poradí: ${totalBatches} • Spolu kusov: ${totalPieces}`,
        bodyHtml,
        '\uFEFF' + csvLines.join('\r\n'),
        `vsetky-zasobarne-${new Date().toISOString().slice(0, 10)}.csv`,
        true
    );
    updateStatus('🏠 Súhrn všetkých zásobární otvorený', 'Môžete uložiť ako PDF alebo Excel', true);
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

function openCloudQrModal() {
    const box = document.getElementById('cloud-qr-box');
    const copyBtn = document.getElementById('cloud-qr-copy-btn');
    const warn = document.getElementById('cloud-qr-warning');
    const info = document.getElementById('cloud-qr-info');
    const pinStep = document.getElementById('cloud-qr-pin-step');
    const pinInput = document.getElementById('cloud-qr-pin-input');
    if (!box || !warn || !info || !pinStep || !pinInput) return;

    lastGeneratedCloudEncString = '';
    box.innerHTML = '';
    box.style.display = 'none';
    if (copyBtn) copyBtn.style.display = 'none';
    const hasUrl = !!(cloudConfig.url && cloudConfig.url.trim());

    if (!hasUrl) {
        info.innerText = '';
        pinStep.style.display = 'none';
        warn.style.display = 'block';
    } else {
        warn.style.display = 'none';
        info.innerText = `Zásobáreň: ${getCurrentRoomLabel()}`;
        pinInput.value = '';
        pinStep.style.display = 'flex';
    }

    document.getElementById('cloud-qr-modal').style.display = 'flex';
    scrollModalToTop('cloud-qr-modal');
    if (hasUrl) {
        setTimeout(() => pinInput.focus(), 50);
    }
}

async function generateEncryptedCloudQr() {
    const pinInput = document.getElementById('cloud-qr-pin-input');
    const pinStep = document.getElementById('cloud-qr-pin-step');
    const box = document.getElementById('cloud-qr-box');
    const copyBtn = document.getElementById('cloud-qr-copy-btn');
    const warn = document.getElementById('cloud-qr-warning');
    const pin = (pinInput?.value || '').trim();

    if (!/^\d{4}$/.test(pin)) {
        playBeep('ERR');
        showToast('⚠️ Zadajte presne 4 číslice PINu');
        return;
    }

    try {
        const encObj = await encryptCloudPayloadWithPin({
            url: cloudConfig.url || '',
            room: cloudConfig.room || '',
            secret: cloudConfig.secret || '',
            geminiKey: cloudConfig.geminiKey || ''
        }, pin);

        const payload = "FC1:" + btoa(JSON.stringify(encObj));
        lastGeneratedCloudEncString = payload;
        pinStep.style.display = 'none';
        box.innerHTML = '';

        if (typeof QRCode !== 'undefined') {
            box.style.display = 'flex';
            new QRCode(box, {
                text: payload,
                width: 250,
                height: 250,
                colorDark: '#000000',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.L
            });
            if (copyBtn) copyBtn.style.display = 'block';
            playBeep('IN');
        } else {
            box.style.display = 'none';
            if (copyBtn) copyBtn.style.display = 'block';
            warn.innerText = '⚠️ Knižnica QRCode sa nepodarila načítať (skontrolujte internet).';
            warn.style.display = 'block';
        }
    } catch (e) {
        playBeep('ERR');
        showToast('❌ Chyba šifrovania QR kódu');
    }
}

function closeCloudQrModal() {
    blurActiveElement();
    document.getElementById('cloud-qr-modal').style.display = 'none';
    lastScanTime = Date.now();
}

initUiIcons();
syncInventoryToCatalog();
renderFridgeSwitcher();
renderInventory();
startCloudSync();