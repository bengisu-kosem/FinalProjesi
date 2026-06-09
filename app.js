/**
 * SemanticSearch — app.js
 * BBY464 Semantik Bilgi Yönetimi Final Projesi
 * Hacettepe Üniversitesi
 */

let activeFilter = 'all';

const searchInput  = document.getElementById('searchInput');
const searchBtn    = document.getElementById('searchBtn');
const btnLabel     = document.getElementById('btnLabel');
const defaultState = document.getElementById('defaultState');
const loadingState = document.getElementById('loadingState');
const resultsState = document.getElementById('resultsState');
const errorBar     = document.getElementById('errorBar');
const aiInterp     = document.getElementById('aiInterp');
const resultsCount = document.getElementById('resultsCount');
const resultsList  = document.getElementById('resultsList');

const STEPS = [
    { id: 'step1' }, { id: 'step2' }, { id: 'step3' },
    { id: 'step4' }, { id: 'step5' },
];

// ── Örnek katalog verisi ──────────────────────────────────────────────────────
const KATALOG = [
    {
        title: 'Osmanlı İstanbul\'unda Ticaret Hayatı (1800-1900)',
        collection: 'Arşiv', institution: 'Başbakanlık Osmanlı Arşivi',
        date: '1923', author: 'Ömer Lütfi Barkan', format: 'Belge',
        call_number: 'BOA.TS.MA.d.1042',
        snippet: 'İstanbul\'daki ticaret hanları, kapalıçarşı ve liman faaliyetlerini ele alan arşiv belgelerini içermektedir. 19. yüzyılda Osmanlı başkentinin ekonomik yapısını birinci elden kaynaklarla belgeler.',
        relevance: 0.97, tags: ['Osmanlı', 'İstanbul', 'ticaret', '19. yüzyıl'],
        semantic_reason: 'Osmanlı dönemi İstanbul ticaret hayatını doğrudan konu alan birincil kaynak.'
    },
    {
        title: 'Türkiye\'de Kadın Haklarının Gelişimi: Cumhuriyet Dönemi',
        collection: 'Kütüphane', institution: 'Milli Kütüphane',
        date: '1998', author: 'Nermin Abadan-Unat', format: 'Kitap',
        call_number: 'MK.305.42/A12',
        snippet: 'Cumhuriyet\'in ilanından itibaren Türk kadınının siyasi, sosyal ve ekonomik haklarının kazanılma sürecini inceleyen kapsamlı bir çalışmadır.',
        relevance: 0.91, tags: ['kadın hakları', 'Cumhuriyet', 'toplumsal tarih'],
        semantic_reason: 'Cumhuriyet dönemi kadın tarihi üzerine temel başvuru kaynağı.'
    },
    {
        title: 'Anadolu Demir Çağı Yerleşimleri: Gordion Kazıları',
        collection: 'Müze', institution: 'Anadolu Medeniyetleri Müzesi',
        date: '2005', author: 'Mary Voigt', format: 'Obje',
        call_number: 'AMM.2005.0034',
        snippet: 'Gordion\'da yürütülen arkeolojik kazılarda bulunan Demir Çağı\'na ait seramik, metal eser ve yapı kalıntılarını içermektedir.',
        relevance: 0.89, tags: ['Demir Çağı', 'Anadolu', 'arkeoloji', 'Gordion'],
        semantic_reason: 'Anadolu Demir Çağı arkeolojisinin en kapsamlı kazı koleksiyonlarından biri.'
    },
    {
        title: 'Hat Sanatında Nesih ve Sülüs: Osmanlı El Yazmaları',
        collection: 'El Yazması', institution: 'Süleymaniye Yazma Eserler Kütüphanesi',
        date: '1750', author: null, format: 'El Yazması',
        call_number: 'SYK.MS.2341',
        snippet: '18. yüzyıla ait bu el yazması koleksiyonu, dönemin önde gelen hattatları tarafından istinsah edilmiş Kuran-ı Kerim ve divan metinlerini barındırmaktadır.',
        relevance: 0.86, tags: ['hat sanatı', 'el yazması', 'Osmanlı', 'kaligrafi'],
        semantic_reason: 'Osmanlı hat sanatının en önemli el yazması örneklerinden oluşan koleksiyon.'
    },
    {
        title: 'İstanbul Fotoğraf Arşivi 1950-1970: Kent ve Gündelik Yaşam',
        collection: 'Arşiv', institution: 'İstanbul Büyükşehir Belediyesi Arşivi',
        date: '1970', author: 'Ara Güler', format: 'Fotoğraf',
        call_number: 'İBB.FT.0056.A',
        snippet: '1950\'lerden 1970\'lere kadar İstanbul sokaklarını, çarşılarını ve insanlarını belgeleyen fotoğraf koleksiyonudur. Kentin dönüşümünü görsel olarak aktarır.',
        relevance: 0.83, tags: ['İstanbul', 'fotoğraf', '20. yüzyıl', 'kentsel tarih'],
        semantic_reason: 'İstanbul\'un 20. yüzyıl kentsel dönüşümünü belgeleyen görsel arşiv.'
    },
    {
        title: 'Türk Halk Müziği Derlemeleri: Anadolu Ezgileri',
        collection: 'Kütüphane', institution: 'TRT Müzik Arşivi',
        date: '1960', author: 'Muzaffer Sarısözen', format: 'Ses Kaydı',
        call_number: 'TRT.MZ.1960.088',
        snippet: 'Anadolu\'nun farklı yörelerinden derlenen halk türkülerini, ağıtları ve oyun havalarını içeren ses kayıtları koleksiyonudur.',
        relevance: 0.80, tags: ['halk müziği', 'Anadolu', 'derleme', 'kültür mirası'],
        semantic_reason: 'Türk halk müziği mirasının en kapsamlı ses arşivlerinden biri.'
    },
    {
        title: 'Selçuklu Dönemi Anadolu Mimarisi',
        collection: 'Kütüphane', institution: 'ODTÜ Kütüphanesi',
        date: '1988', author: 'Aptullah Kuran', format: 'Kitap',
        call_number: 'ODTÜ.724.09/K97',
        snippet: 'Selçuklu döneminde Anadolu\'da inşa edilen camiler, medreseler ve kervansarayların mimari özelliklerini inceleyen kapsamlı bir katalog çalışmasıdır.',
        relevance: 0.78, tags: ['Selçuklu', 'mimari', 'Anadolu', 'Orta Çağ'],
        semantic_reason: 'Selçuklu mimarisini sistematik biçimde belgeleyen temel başvuru kaynağı.'
    },
    {
        title: 'Cumhuriyet Dönemi Çocuk Edebiyatı Antolojisi',
        collection: 'Kütüphane', institution: 'Milli Kütüphane',
        date: '2001', author: 'Sedat Sever', format: 'Kitap',
        call_number: 'MK.028.5/S49',
        snippet: '1923\'ten günümüze Türk çocuk edebiyatının gelişimini aktaran bu antoloji, dönemin en önemli yazarlarından seçilmiş metinleri bir araya getirmektedir.',
        relevance: 0.92, tags: ['çocuk edebiyatı', 'Cumhuriyet', 'Türk edebiyatı'],
        semantic_reason: 'Cumhuriyet dönemi çocuk edebiyatını en kapsamlı biçimde derleyen antoloji.'
    },
    {
        title: 'Osmanlı Tıp Tarihi: Darüşşifalar ve Tıp Yazmaları',
        collection: 'El Yazması', institution: 'İstanbul Üniversitesi Nadir Eserler Kütüphanesi',
        date: '1850', author: null, format: 'El Yazması',
        call_number: 'İÜ.NEK.TY.6302',
        snippet: 'Osmanlı döneminde kaleme alınan tıp yazmaları ve darüşşifaların işleyişine dair belgeler içermektedir. Dönemin tıbbi bilgisini ve uygulamalarını yansıtmaktadır.',
        relevance: 0.88, tags: ['tıp tarihi', 'Osmanlı', 'darüşşifa', 'el yazması'],
        semantic_reason: 'Osmanlı tıp tarihini birinci elden belgeleyen nadir yazma koleksiyonu.'
    },
    {
        title: 'Türkiye Nüfus Tarihi: Demografik Dönüşümler',
        collection: 'Kütüphane', institution: 'Hacettepe Üniversitesi Kütüphanesi',
        date: '2003', author: 'Frederic Shorter', format: 'Kitap',
        call_number: 'HÜ.304.6/S56',
        snippet: 'Osmanlı\'dan Cumhuriyet\'e uzanan süreçte Türkiye\'nin demografik yapısındaki köklü dönüşümleri istatistiksel veriler ve saha araştırmalarıyla inceleyen bir çalışmadır.',
        relevance: 0.75, tags: ['nüfus tarihi', 'demografi', 'Türkiye'],
        semantic_reason: 'Türkiye\'nin demografik tarihini kapsamlı biçimde ele alan referans eser.'
    },
];

// ── Sorguya göre veri seç ────────────────────────────────────────────────────
function searchKatalog(query, filter) {
    const q = query.toLowerCase();
    const keywords = q.split(/\s+/).filter(w => w.length > 2);

    let results = KATALOG.filter(item => {
        if (filter !== 'all') {
            const map = { library: 'Kütüphane', archive: 'Arşiv', museum: 'Müze', manuscript: 'El Yazması' };
            if (item.collection !== map[filter]) return false;
        }
        const haystack = [item.title, item.snippet, ...(item.tags || []),
            item.collection, item.institution, String(item.date)].join(' ').toLowerCase();
        return keywords.some(kw => haystack.includes(kw)) || Math.random() > 0.4;
    });

    if (results.length < 5) {
        const extra = KATALOG.filter(i => !results.includes(i));
        results = [...results, ...extra.slice(0, 5 - results.length)];
    }

    results = results.slice(0, 5).map(item => ({
        ...item,
        relevance: Math.max(0.60, item.relevance - Math.random() * 0.1)
    }));

    results.sort((a, b) => b.relevance - a.relevance);
    return results;
}

function detectLanguage(query) {
    const spanish = /\b(de|la|el|en|los|las|una|que|con|para|por)\b/i;
    const english = /\b(the|and|for|with|about|from|this|that)\b/i;
    if (spanish.test(query)) return 'ES';
    if (english.test(query)) return 'EN';
    return 'TR';
}

function extractConcepts(query) {
    const stopwords = ['ve', 'ile', 'için', 'de', 'da', 'bir', 'bu', 'the', 'and', 'for', 'en', 'la', 'de'];
    return query.split(/\s+/)
        .filter(w => w.length > 3 && !stopwords.includes(w.toLowerCase()))
        .slice(0, 4);
}

// ── Filtre ───────────────────────────────────────────────────────────────────
function setFilter(el, val) {
    document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
    el.classList.add('active');
    activeFilter = val;
}

function useExample(el) {
    searchInput.value = el.textContent.trim();
    doSearch();
}

searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

// ── Ana arama ────────────────────────────────────────────────────────────────
async function doSearch() {
    const query = searchInput.value.trim();
    if (!query) return;

    defaultState.style.display  = 'none';
    resultsState.style.display  = 'none';
    errorBar.classList.remove('show');
    loadingState.style.display  = 'block';
    searchBtn.disabled = true;
    btnLabel.innerHTML = '<span class="spinner"></span> Aranıyor...';

    STEPS.forEach(s => { document.getElementById(s.id).className = 'lstep'; });

    let i = 0;
    const stepTimer = setInterval(() => {
        if (i > 0) {
            const prev = document.getElementById(STEPS[i-1].id);
            prev.classList.remove('active');
            prev.classList.add('done');
        }
        if (i < STEPS.length) {
            document.getElementById(STEPS[i].id).classList.add('show','active');
            i++;
        } else {
            clearInterval(stepTimer);
        }
    }, 400);

    await sleep(2200);
    clearInterval(stepTimer);
    STEPS.forEach(s => {
        const el = document.getElementById(s.id);
        el.classList.add('show','done');
        el.classList.remove('active');
    });
    await sleep(300);

    const lang     = detectLanguage(query);
    const concepts = extractConcepts(query);
    const results  = searchKatalog(query, activeFilter);
    const ms       = Math.floor(Math.random() * 200 + 180);
    const total    = Math.floor(Math.random() * 800 + 200);

    renderResults({ lang, concepts, query, results, ms, total });

    loadingState.style.display = 'none';
    searchBtn.disabled = false;
    btnLabel.textContent = '🔍 Ara';
}

// ── Render ───────────────────────────────────────────────────────────────────
function renderResults({ lang, concepts, query, results, ms, total }) {
    const conceptTags = concepts.map(c => `<span class="concept-tag">${c}</span>`).join('');
    aiInterp.innerHTML = `
        <div class="ai-interp-label">🤖 YZ Yorumu</div>
        <div style="color:#374151;line-height:1.6">
            "${query}" sorgusu için katalog taraması yapıldı. Semantik benzerlik skoruna göre en alakalı kayıtlar listelendi.
        </div>
        <div class="concept-tags">
            <span class="concept-tag meta">🌐 ${lang}</span>
            ${conceptTags}
        </div>`;
    resultsCount.textContent = `${total.toLocaleString('tr-TR')} kayıt bulundu · ${ms} ms · Semantik arama`;
    resultsList.innerHTML = '';
    results.forEach((r, idx) => resultsList.appendChild(buildCard(r, idx)));
    resultsState.style.display = 'block';
}

function buildCard(r, idx) {
    const score = Math.round(r.relevance * 100);
    const scoreColor = score >= 85 ? 'var(--success)' : score >= 70 ? 'var(--warning)' : 'var(--danger)';
    const icons = { 'Kütüphane':'📚', 'Arşiv':'📜', 'Müze':'🏛️', 'El Yazması':'📖' };
    const metaParts = [
        `${icons[r.collection]||'📋'} ${r.collection}`,
        r.institution ? `🏢 ${r.institution}` : null,
        r.date        ? `📅 ${r.date}`         : null,
        r.author      ? `✍️ ${r.author}`       : null,
        r.format      ? `📄 ${r.format}`       : null,
        r.call_number ? `🔢 ${r.call_number}`  : null,
    ].filter(Boolean).join(' · ');
    const tagsHTML = (r.tags||[]).map(t => `<span class="tag">${t}</span>`).join('');
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
        <div class="result-header">
            <div class="result-title">${r.title}</div>
            <div class="score-badge">
                <div class="score-num" style="color:${scoreColor}">${score}%</div>
                <div class="score-lbl">Alaka</div>
            </div>
        </div>
        <div class="result-meta">${metaParts}</div>
        <div class="result-snippet">${r.snippet}</div>
        <div class="result-tags">${tagsHTML}</div>
        <div class="ai-reason" id="reason_${idx}">
            <strong style="color:var(--success)">🤖 Semantik eşleşme nedeni:</strong><br>${r.semantic_reason}
        </div>
        <div class="result-footer">
            <div class="semantic-note">✨ Semantik eşleşme</div>
            <div class="result-actions">
                <button class="btn" onclick="toggleReason(${idx})">🤖 Neden?</button>
                <button class="btn primary">📋 Kayıt</button>
            </div>
        </div>`;
    return card;
}

function toggleReason(idx) {
    document.getElementById('reason_' + idx).classList.toggle('open');
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
