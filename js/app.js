// Core Application Logic for Tarun & Shakshi Romantic Journey
let romanticEffects = null;
let romanticAudio = null;

const AppState = {
    currentStep: -1, // -1: Intro, 0 to N-1: Questions, N: Completion
    answers: {},
    runawayDodges: 0
};

// Initialize after DOM loads or immediately if already loaded
function initApp() {
    romanticEffects = new RomanticEffects();
    romanticAudio = new RomanticAudio();

    // Check for saved config overrides in localStorage
    const savedPhone = localStorage.getItem('tarun_whatsapp_phone');
    if (savedPhone) {
        CONFIG.whatsappNumber = savedPhone;
    }
    const savedPin = localStorage.getItem('tarun_admin_pin');
    if (savedPin) {
        CONFIG.adminPin = savedPin;
    }

    setupEventListeners();
    checkUrlTriggers();
    renderStep(); // Render the intro or current step immediately!
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Setup Global Event Listeners
function setupEventListeners() {
    // Music Toggle Button
    const musicBtn = document.getElementById('musicToggleBtn');
    if (musicBtn) {
        musicBtn.addEventListener('click', () => {
            const isPlaying = romanticAudio.toggleMelody();
            musicBtn.classList.toggle('playing', isPlaying);
            const statusText = musicBtn.querySelector('.music-text');
            if (statusText) {
                statusText.innerText = isPlaying ? "Music: Playing 🎵" : "Play Music 🎶";
            }
            showToast(isPlaying ? "Romantic ambient music started ❤️" : "Music paused ⏸️");
        });
    }

    // Secret Admin Lock Button
    const secretLockBtn = document.getElementById('secretLockBtn');
    if (secretLockBtn) {
        secretLockBtn.addEventListener('click', () => {
            openAdminModal();
        });
    }

    // Keyboard shortcut for Tarun: Ctrl + Shift + L
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l') {
            e.preventDefault();
            openAdminModal();
        }
    });
}

// Check if URL contains secret flags
function checkUrlTriggers() {
    const hash = window.location.hash.toLowerCase();
    const searchParams = new URLSearchParams(window.location.search);

    // Auto-clear test history if ?reset is present
    if (searchParams.has('reset') || hash === '#reset') {
        localStorage.removeItem('tarun_shakshi_responses');
        localStorage.removeItem('tarun_sakshi_responses');
    }

    if (hash === '#admin' || searchParams.has('admin')) {
        setTimeout(openAdminModal, 400);
    }
    
    // Check if URL has answers code shared
    if (searchParams.has('love_code')) {
        const code = searchParams.get('love_code');
        setTimeout(() => {
            openAdminModal();
            importLoveCode(code);
        }, 500);
    }
}

// Start Romantic Journey (from Intro)
function startJourney() {
    romanticAudio.playChime();
    romanticEffects.burst(window.innerWidth / 2, window.innerHeight / 2, 45);

    // Auto-start ambient music if not yet started
    if (!romanticAudio.isPlaying) {
        const musicBtn = document.getElementById('musicToggleBtn');
        const isPlaying = romanticAudio.toggleMelody();
        if (musicBtn) {
            musicBtn.classList.toggle('playing', isPlaying);
            const statusText = musicBtn.querySelector('.music-text');
            if (statusText) statusText.innerText = "Music: Playing 🎵";
        }
    }

    AppState.currentStep = 0;
    renderStep();
}

// Render Current Step (Question or Completion)
function renderStep() {
    const container = document.getElementById('mainContainer');
    const progressContainer = document.getElementById('progressContainer');

    if (AppState.currentStep === -1) {
        // Show Intro
        if (progressContainer) progressContainer.style.display = 'none';
        renderIntro(container);
        return;
    }

    if (AppState.currentStep >= CONFIG.questions.length) {
        // Show Completion
        if (progressContainer) progressContainer.style.display = 'none';
        renderCompletion(container);
        return;
    }

    // Show Question
    if (progressContainer) {
        progressContainer.style.display = 'block';
        updateProgressBar();
    }

    const q = CONFIG.questions[AppState.currentStep];
    renderQuestion(container, q);
}

// Update the glowing romantic progress bar
function updateProgressBar() {
    const total = CONFIG.questions.length;
    const current = AppState.currentStep + 1;
    const percent = Math.round((current / total) * 100);

    const stepLabel = document.getElementById('stepLabel');
    const percentLabel = document.getElementById('percentLabel');
    const progressFill = document.getElementById('progressFill');

    if (stepLabel) stepLabel.innerText = `Question ${current} of ${total} 💖`;
    if (percentLabel) percentLabel.innerText = `${percent}%`;
    if (progressFill) progressFill.style.width = `${percent}%`;
}

// Render Intro
function renderIntro(container) {
    container.innerHTML = `
        <div class="card-frame intro-content">
            <div class="heart-badge">💖</div>
            <h1 class="intro-title">Hey ${CONFIG.girlName} ✨</h1>
            <h2 class="intro-subtitle">A Special Surprise from ${CONFIG.boyName}'s Heart</h2>
            <p class="intro-desc">
                Kuch baatein aisi hoti hain jo roz keh nahi paate...<br/>
                Isiliye tumhare liye ek pyara sa romantic questionnaire banaya hai.<br/>
                Har sawaal ka jawaab dil se dena! ❤️
            </p>

            <div style="background: rgba(0,0,0,0.25); border: 1px dashed rgba(255, 107, 139, 0.4); border-radius: 18px; padding: 1.1rem; margin-bottom: 1.75rem; text-align: left;">
                <div style="font-weight: 600; color: var(--primary-rose); margin-bottom: 0.5rem; font-size: 0.95rem; text-align: center;">
                    🌸 6 Romantic Questions for Shakshi 🌸
                </div>
                <div style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.6;">
                    • <strong>Q1:</strong> Pehli mulakat & dil ki ghanti 😉<br/>
                    • <strong>Q2:</strong> Hamari sabse pyari memory 💭<br/>
                    • <strong>Q3:</strong> Shakshi ki dream date 🥂<br/>
                    • <strong>Q4:</strong> Tarun ki sabse cute aadat 🥰<br/>
                    • <strong>Q5:</strong> The Big Forever Question 💍<br/>
                    • <strong>Q6:</strong> Secret Letter for Tarun 💌
                </div>
            </div>

            <button class="btn-primary" style="font-size: 1.15rem; padding: 1.1rem 2rem;" onclick="startJourney()">
                <span>Answer Romantic Questions</span>
                <span style="font-size: 1.35rem;">➔ 💖</span>
            </button>
        </div>
    `;
}

// Render Question Based on Type
function renderQuestion(container, q) {
    let questionHtml = '';

    if (q.type === 'choice') {
        const savedVal = AppState.answers[q.id] || '';
        const isCustom = savedVal && !q.options.some(opt => opt.text === savedVal);

        questionHtml = `
            <div class="options-list">
                ${q.options.map((opt, idx) => `
                    <button class="option-btn ${savedVal === opt.text ? 'selected' : ''}" 
                            onclick="selectChoiceOption('${q.id}', '${encodeURIComponent(opt.text)}', this)">
                        <span class="option-icon">${opt.icon}</span>
                        <span>${opt.text}</span>
                    </button>
                `).join('')}
            </div>
            ${q.allowCustom ? `
                <div class="custom-input-box">
                    <input type="text" id="customInput_${q.id}" 
                           placeholder="${q.customPlaceholder || 'Ya apna custom jawaab yahan likhein...'}" 
                           value="${isCustom ? savedVal : ''}"
                           oninput="handleCustomInput('${q.id}', this.value)" />
                </div>
            ` : ''}
        `;
    } else if (q.type === 'text') {
        const savedVal = AppState.answers[q.id] || '';
        questionHtml = `
            <textarea class="textarea-input" id="textInput_${q.id}" 
                      placeholder="${q.placeholder}"
                      oninput="handleTextInput('${q.id}', this.value)">${savedVal}</textarea>
        `;
    } else if (q.type === 'card-select') {
        const savedVal = AppState.answers[q.id] || '';
        questionHtml = `
            <div class="cards-grid">
                ${q.options.map(opt => `
                    <div class="date-card ${savedVal === opt.title ? 'selected' : ''}" 
                         onclick="selectCardOption('${q.id}', '${encodeURIComponent(opt.title)}', this)">
                        <div>
                            <div class="date-card-title">${opt.title}</div>
                            <div class="date-card-desc">${opt.desc}</div>
                        </div>
                        <div class="date-card-tag">${opt.tag}</div>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (q.type === 'runaway') {
        questionHtml = `
            <div class="runaway-arena" id="runawayArena">
                <button class="btn-yes" onclick="handleYesClick('${q.id}', '${q.yesText}')">
                    ${q.yesText}
                </button>
                <button class="btn-no" id="btnNo" 
                        onmouseover="dodgeNoButton()" 
                        ontouchstart="dodgeNoButton(event)"
                        onclick="dodgeNoButton(event)">
                    ${q.noText}
                </button>
            </div>
            <p id="runawayHint" style="text-align: center; font-size: 0.85rem; color: var(--primary-rose); min-height: 1.2rem;"></p>
        `;
    } else if (q.type === 'letter') {
        const savedVal = AppState.answers[q.id] || '';
        questionHtml = `
            <textarea class="textarea-input" style="min-height: 150px; font-size: 1.05rem;" id="letterInput_${q.id}" 
                      placeholder="${q.placeholder}"
                      oninput="handleTextInput('${q.id}', this.value)">${savedVal}</textarea>
        `;
    }

    container.innerHTML = `
        <div class="card-frame">
            <div class="question-category">${q.title}</div>
            <h2 class="question-text">${q.question}</h2>
            ${questionHtml}
            <div class="nav-actions">
                ${AppState.currentStep > 0 ? `
                    <button class="btn-secondary" onclick="prevStep()">
                        <span>← Back</span>
                    </button>
                ` : '<div></div>'}
                <button class="btn-primary" style="width: auto; padding: 0.8rem 1.8rem;" onclick="nextStep()">
                    <span>${AppState.currentStep === CONFIG.questions.length - 1 ? 'Send to Tarun ❤️' : 'Next ➔'}</span>
                </button>
            </div>
        </div>
    `;
}

// Option selection handlers
function selectChoiceOption(qid, encodedVal, btn) {
    const val = decodeURIComponent(encodedVal);
    romanticAudio.playPop();

    // Deselect other buttons
    const parent = btn.closest('.options-list');
    parent.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    // Clear custom input
    const customInput = document.getElementById(`customInput_${qid}`);
    if (customInput) customInput.value = '';

    AppState.answers[qid] = val;
}

function handleCustomInput(qid, val) {
    if (val.trim()) {
        // Deselect standard buttons
        const container = document.querySelector('.options-list');
        if (container) {
            container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        }
        AppState.answers[qid] = val.trim();
    }
}

function handleTextInput(qid, val) {
    AppState.answers[qid] = val;
}

function selectCardOption(qid, encodedVal, card) {
    const val = decodeURIComponent(encodedVal);
    romanticAudio.playPop();

    const parent = card.closest('.cards-grid');
    parent.querySelectorAll('.date-card').forEach(c => c.classList.remove('selected'));
    card.classList.add('selected');

    AppState.answers[qid] = val;
}

// Playful Runaway Button Mechanics
const RUNAWAY_MESSAGES = [
    "Oops! Pakad nahi paogi! 😜",
    "Wrong button miss! Sirf YES allowed hai! 🙈",
    "Tarun won't accept a NO! 😂❤️",
    "Arre itna bhaag kyu rahi ho? Haan bolo na! 🥰",
    "Dil se socho, NO ka option exist hi nahi karta! ✨",
    "Aise kaise NO! Ek baar phir try karo 😋"
];

function dodgeNoButton(e) {
    if (e) e.preventDefault();
    romanticAudio.playPop();
    AppState.runawayDodges++;

    const btnNo = document.getElementById('btnNo');
    const hint = document.getElementById('runawayHint');
    if (!btnNo) return;

    // Random displacement within the arena
    const arena = document.getElementById('runawayArena');
    const arenaRect = arena.getBoundingClientRect();

    const maxX = (arenaRect.width / 2) - 60;
    const maxY = 65;

    const randomX = (Math.random() - 0.5) * maxX * 1.8;
    const randomY = (Math.random() - 0.5) * maxY * 1.8;
    const randomRotate = (Math.random() - 0.5) * 35;

    btnNo.style.position = 'relative';
    btnNo.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg) scale(0.92)`;

    if (hint) {
        const msg = RUNAWAY_MESSAGES[AppState.runawayDodges % RUNAWAY_MESSAGES.length];
        hint.innerText = msg;
    }
}

function handleYesClick(qid, yesText) {
    romanticAudio.playPop();
    romanticEffects.burst(window.innerWidth / 2, window.innerHeight / 2, 60);
    AppState.answers[qid] = yesText;

    const btnYes = document.querySelector('.btn-yes');
    if (btnYes) {
        btnYes.innerHTML = "You said YES! ❤️✨";
        btnYes.style.transform = "scale(1.15)";
    }

    setTimeout(() => {
        nextStep();
    }, 700);
}

// Next Step with Validation
function nextStep() {
    const currentQ = CONFIG.questions[AppState.currentStep];

    // Check if answered
    const answer = AppState.answers[currentQ.id];
    if (!answer || (typeof answer === 'string' && !answer.trim())) {
        showToast("Arre Shakshi, ek pyara sa jawaab toh do na ❤️");
        return;
    }

    romanticAudio.playChime();
    romanticEffects.burst(window.innerWidth / 2, window.innerHeight / 3, 25);

    AppState.currentStep++;

    if (AppState.currentStep >= CONFIG.questions.length) {
        finishAndSave();
    } else {
        renderStep();
    }
}

function prevStep() {
    if (AppState.currentStep > 0) {
        romanticAudio.playPop();
        AppState.currentStep--;
        renderStep();
    }
}

// Finish & Save Submission
function finishAndSave() {
    romanticAudio.playCelebration();
    romanticEffects.burst(window.innerWidth / 2, window.innerHeight / 2, 100);

    const submissionData = {
        timestamp: new Date().toISOString(),
        formattedDate: new Date().toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        }),
        answers: { ...AppState.answers }
    };

    // 1. Save to LocalStorage
    saveSubmissionLocally(submissionData);

    // 2. Optional: Send to Cloud Webhook if configured
    if (CONFIG.webhookUrl) {
        sendToWebhook(submissionData);
    }

    renderStep();
}

// Save to LocalStorage under 'tarun_shakshi_responses'
function saveSubmissionLocally(data) {
    try {
        const existing = JSON.parse(localStorage.getItem('tarun_shakshi_responses') || localStorage.getItem('tarun_sakshi_responses') || '[]');
        existing.unshift(data);
        localStorage.setItem('tarun_shakshi_responses', JSON.stringify(existing));
    } catch (err) {
        console.error("Storage error:", err);
    }
}

// Send to Cloud Webhook
async function sendToWebhook(data) {
    try {
        await fetch(CONFIG.webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sender: `${CONFIG.girlName}`,
                recipient: `${CONFIG.boyName}`,
                data: data
            })
        });
    } catch (e) {
        console.log("Webhook sync completed.");
    }
}

// Generate Encrypted / Base64 Love Code
function generateLoveCode() {
    const payload = JSON.stringify({
        date: new Date().toLocaleDateString(),
        answers: AppState.answers
    });
    return 'TARUN-LOVE-' + btoa(unescape(encodeURIComponent(payload)));
}

// Render Completion / Thank you Screen
function renderCompletion(container) {
    const loveCode = generateLoveCode();
    const whatsappText = formatWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber ? CONFIG.whatsappNumber.replace(/[^0-9]/g, '') : ''}?text=${encodeURIComponent(whatsappText)}`;

    container.innerHTML = `
        <div class="card-frame" style="text-align: center;">
            <div class="celebrate-badge">🎉💖</div>
            <h1 class="intro-title" style="font-size: 2.2rem;">Thank You, ${CONFIG.girlName}!</h1>
            <p class="intro-subtitle" style="font-size: 1.5rem; margin-bottom: 1rem;">Tumne Tarun ka dil jeet liya ❤️</p>
            
            <!-- Tarun's Heartfelt Love Letter -->
            <div class="tarun-love-card">
                <div class="tarun-stamp">💌 FROM TARUN'S HEART</div>
                <div style="font-family: 'Dancing Script', cursive; font-size: 1.7rem; color: #ff3366; margin-bottom: 0.6rem; font-weight: 700;">
                    Dearest ${CONFIG.girlName},
                </div>
                <p class="tarun-letter-body">
                    "Shakshi, tum meri zindagi ka sabse khoobsurat aur pyara hissa ho. Tumhari hasi, tumhara gussa, tumhari choti-choti baatein... sab kuch mere dil ke sabse kareeb hai.<br/><br/>
                    Duniya chahe kitni bhi badal jaye, mera pyaar tumhare liye hamesha pehle din jaisa hi rahega — sachha, pagal aur bepanah.<br/><br/>
                    Thank you for making my life so magical and full of smiles. Hamesha mere saath rehna!"
                </p>
                <div class="tarun-signature">
                    Forever & Always Yours,<br/>
                    <span style="font-size: 2.1rem; color: #ff3366;">With all my love, ${CONFIG.boyName} ❤️</span>
                </div>
            </div>

            <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: 1.25rem; font-weight: 500;">
                Aapke saare pyare jawaab save ho chuke hain. Ab ek click me Tarun ko WhatsApp par bhej kar surprise kar do!
            </p>

            <a href="${whatsappUrl}" target="_blank" class="whatsapp-cta">
                <span style="font-size: 1.4rem;">💬</span>
                <span>Send Answers to Tarun on WhatsApp</span>
            </a>

            <div class="final-card-box">
                <div style="font-weight: 700; color: var(--pink-rose); margin-bottom: 0.75rem; text-align: center; font-size: 1.05rem;">
                    🌸 Shakshi's Love Summary 🌸
                </div>
                ${CONFIG.questions.map((q, i) => `
                    <div class="final-summary-item">
                        <strong>Q${i + 1}. ${q.question.substring(0, 50)}...</strong>
                        <span>❤️ ${AppState.answers[q.id] || 'Not answered'}</span>
                    </div>
                `).join('')}
            </div>

            <div style="display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
                <button class="btn-secondary" onclick="copyLoveSummary()">
                    📋 Copy Summary
                </button>
                <button class="btn-secondary" onclick="shareLoveCode('${loveCode}')">
                    💌 Share Love Code
                </button>
            </div>
        </div>
    `;
}

// Format sweet WhatsApp message with emojis
function formatWhatsAppMessage() {
    let msg = `*❤️ A Romantic Message for ${CONFIG.boyName} from ${CONFIG.girlName} ❤️*\n\n`;
    CONFIG.questions.forEach((q, idx) => {
        const ans = AppState.answers[q.id] || '';
        msg += `*${idx + 1}. ${q.title}*\n${ans}\n\n`;
    });
    msg += `---------------------------------\n`;
    msg += `*"Shakshi, thank you for making my life so magical and full of smiles. Hamesha mere saath rehna!"*\n\n`;
    msg += `_Forever & Always Yours,_\n`;
    msg += `*— With all my love, Tarun ❤️*\n`;
    return msg;
}

// Copy Love Summary
function copyLoveSummary() {
    const text = formatWhatsAppMessage();
    navigator.clipboard.writeText(text).then(() => {
        romanticEffects.burst(window.innerWidth / 2, window.innerHeight / 2, 30);
        showToast("Love summary copied to clipboard! 📋❤️");
    }).catch(() => {
        showToast("Summary ready to send!");
    });
}

function shareLoveCode(code) {
    navigator.clipboard.writeText(code).then(() => {
        romanticEffects.burst(window.innerWidth / 2, window.innerHeight / 2, 30);
        showToast("Secret Love Code copied! Send it to Tarun 💌");
    });
}

// Toast notification helper
function showToast(msg) {
    let toast = document.getElementById('globalToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'globalToast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<span>💖</span><span>${msg}</span>`;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2800);
}
