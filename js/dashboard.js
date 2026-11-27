// Tarun's Secret Love Portal & Response Viewer
let isAdminAuthenticated = false;

// Open Secret Admin Modal
function openAdminModal() {
    let modal = document.getElementById('adminModal');
    if (!modal) {
        modal = createAdminModalDOM();
    }
    modal.classList.add('active');

    if (!isAdminAuthenticated) {
        renderPinScreen();
    } else {
        renderDashboardScreen();
    }
}

// Close Modal
function closeAdminModal() {
    const modal = document.getElementById('adminModal');
    if (modal) modal.classList.remove('active');
}

// Create Modal DOM Structure
function createAdminModalDOM() {
    const overlay = document.createElement('div');
    overlay.id = 'adminModal';
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
        <div class="modal-card">
            <div class="modal-header">
                <div class="modal-title">
                    <span>🔐</span>
                    <span id="adminModalTitle">Tarun's Secret Portal</span>
                </div>
                <button class="icon-btn" onclick="closeAdminModal()" style="padding: 0.35rem 0.75rem;">✕</button>
            </div>
            <div class="modal-body" id="adminModalBody">
                <!-- Rendered dynamically -->
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeAdminModal();
    });

    return overlay;
}

// Screen 1: PIN Authentication Screen
function renderPinScreen() {
    const body = document.getElementById('adminModalBody');
    const title = document.getElementById('adminModalTitle');
    if (title) title.innerText = "Enter Secret PIN";

    body.innerHTML = `
        <div style="text-align: center; padding: 1rem 0;">
            <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">🔒</div>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.25rem;">
                This area is for Tarun to view Shakshi's romantic answers.<br/>
                <span style="font-size: 0.8rem; color: var(--primary-rose);">(Default PIN: 143)</span>
            </p>
            <div style="max-width: 240px; margin: 0 auto 1.25rem auto;">
                <input type="password" id="adminPinInput" class="admin-input" 
                       placeholder="Enter PIN..." 
                       maxlength="8" 
                       style="text-align: center; font-size: 1.3rem; letter-spacing: 4px;"
                       onkeydown="if(event.key === 'Enter') verifyPin()" />
            </div>
            <button class="btn-primary" style="max-width: 240px; margin: 0 auto;" onclick="verifyPin()">
                Unlock Portal 🔓
            </button>
        </div>
    `;

    setTimeout(() => {
        const input = document.getElementById('adminPinInput');
        if (input) input.focus();
    }, 150);
}

// Verify entered PIN
function verifyPin() {
    const input = document.getElementById('adminPinInput');
    if (!input) return;

    const entered = input.value.trim();
    const correctPin = CONFIG.adminPin || "143";

    if (entered === correctPin) {
        isAdminAuthenticated = true;
        romanticAudio.playChime();
        romanticEffects.burst(window.innerWidth / 2, window.innerHeight / 2, 40);
        renderDashboardScreen();
    } else {
        input.value = '';
        input.style.borderColor = '#ff3366';
        showToast("Incorrect PIN! Try again.");
    }
}

// Screen 2: Admin Dashboard (Viewing Responses & Settings)
function renderDashboardScreen(activeTab = 'responses') {
    const body = document.getElementById('adminModalBody');
    const title = document.getElementById('adminModalTitle');
    if (title) title.innerText = "Tarun's Love Dashboard 💖";

    const submissions = getSubmissions();

    body.innerHTML = `
        <div style="display: flex; gap: 0.5rem; margin-bottom: 1.25rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 0.75rem;">
            <button class="btn-secondary" style="${activeTab === 'responses' ? 'background: var(--primary-pink); border-color: var(--primary-pink);' : ''} font-size: 0.85rem; padding: 0.5rem 1rem;" 
                    onclick="renderDashboardScreen('responses')">
                💌 Shakshi's Replies (${submissions.length})
            </button>
            <button class="btn-secondary" style="${activeTab === 'import' ? 'background: var(--primary-pink); border-color: var(--primary-pink);' : ''} font-size: 0.85rem; padding: 0.5rem 1rem;" 
                    onclick="renderDashboardScreen('import')">
                📥 Import Love Code
            </button>
            <button class="btn-secondary" style="${activeTab === 'settings' ? 'background: var(--primary-pink); border-color: var(--primary-pink);' : ''} font-size: 0.85rem; padding: 0.5rem 1rem;" 
                    onclick="renderDashboardScreen('settings')">
                ⚙️ Settings
            </button>
        </div>

        <div id="adminTabContent">
            ${activeTab === 'responses' ? renderResponsesTab(submissions) : ''}
            ${activeTab === 'import' ? renderImportTab() : ''}
            ${activeTab === 'settings' ? renderSettingsTab() : ''}
        </div>
    `;
}

// Get saved submissions from LocalStorage
function getSubmissions() {
    try {
        return JSON.parse(localStorage.getItem('tarun_shakshi_responses') || localStorage.getItem('tarun_sakshi_responses') || '[]');
    } catch {
        return [];
    }
}

// Render Responses Tab
function renderResponsesTab(submissions) {
    if (submissions.length === 0) {
        return `
            <div style="text-align: center; padding: 2rem 1rem; color: var(--text-muted);">
                <div style="font-size: 3rem; margin-bottom: 0.75rem;">💌</div>
                <h3 style="color: white; margin-bottom: 0.5rem;">No replies yet!</h3>
                <p style="font-size: 0.9rem;">
                    When Shakshi completes the questions, her romantic answers will appear right here.<br/>
                    You can also paste a Love Code in the <strong>Import</strong> tab anytime!
                </p>
            </div>
        `;
    }

    return `
        <div>
            ${submissions.map((sub, idx) => `
                <div class="submission-item">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.65rem;">
                        <span class="submission-time">⏰ Received: ${sub.formattedDate || 'Recently'}</span>
                        <div style="display: flex; gap: 0.4rem;">
                            <button class="btn-secondary" style="font-size: 0.75rem; padding: 0.25rem 0.6rem;" 
                                    onclick="copySubmissionText(${idx})">📋 Copy</button>
                            <button class="btn-secondary" style="font-size: 0.75rem; padding: 0.25rem 0.6rem; color: #ff6b8b;" 
                                    onclick="deleteSubmission(${idx})">🗑️ Delete</button>
                        </div>
                    </div>
                    <div>
                        ${CONFIG.questions.map(q => `
                            <div class="submission-qa">
                                <strong>${q.title}:</strong>
                                <span>❤️ ${sub.answers[q.id] || 'No reply'}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Render Import Love Code Tab
function renderImportTab() {
    return `
        <div style="padding: 0.5rem 0;">
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">
                Agar Shakshi ne apna <strong>Love Code</strong> copy karke WhatsApp ya chat par bheja hai, toh yahan paste karein:
            </p>
            <textarea id="importCodeInput" class="textarea-input" 
                      placeholder="Paste Love Code (e.g. TARUN-LOVE-...)" 
                      style="min-height: 90px; font-size: 0.85rem; font-family: monospace;"></textarea>
            <button class="btn-primary" onclick="processImportCode()">
                ✨ Decrypt & View Answers
            </button>
        </div>
    `;
}

// Decrypt and Import Love Code
function processImportCode() {
    const textarea = document.getElementById('importCodeInput');
    if (!textarea) return;

    const raw = textarea.value.trim();
    if (!raw) {
        showToast("Please paste a valid Love Code!");
        return;
    }

    importLoveCode(raw);
}

function importLoveCode(raw) {
    try {
        const cleanCode = raw.replace(/^TARUN-LOVE-/, '');
        const decodedStr = decodeURIComponent(escape(atob(cleanCode)));
        const parsed = JSON.parse(decodedStr);

        if (!parsed.answers) throw new Error("Invalid structure");

        const newSubmission = {
            timestamp: new Date().toISOString(),
            formattedDate: new Date().toLocaleString('en-IN', {
                dateStyle: 'medium',
                timeStyle: 'short'
            }) + ' (Imported)',
            answers: parsed.answers
        };

        saveSubmissionLocally(newSubmission);
        romanticAudio.playCelebration();
        romanticEffects.burst(window.innerWidth / 2, window.innerHeight / 2, 50);
        showToast("Shakshi's answers loaded successfully! ❤️");
        renderDashboardScreen('responses');
    } catch (err) {
        showToast("Invalid Love Code format. Please check again!");
    }
}

// Copy single submission
function copySubmissionText(index) {
    const submissions = getSubmissions();
    const sub = submissions[index];
    if (!sub) return;

    let text = `*❤️ Shakshi's Love Replies for Tarun ❤️*\nTime: ${sub.formattedDate}\n\n`;
    CONFIG.questions.forEach((q, idx) => {
        text += `*${idx + 1}. ${q.title}*\n${sub.answers[q.id] || ''}\n\n`;
    });

    navigator.clipboard.writeText(text).then(() => {
        showToast("Answers copied to clipboard! 📋");
    });
}

// Delete submission
function deleteSubmission(index) {
    if (!confirm("Are you sure you want to remove this submission record?")) return;
    const submissions = getSubmissions();
    submissions.splice(index, 1);
    localStorage.setItem('tarun_shakshi_responses', JSON.stringify(submissions));
    renderDashboardScreen('responses');
    showToast("Deleted successfully.");
}

// Render Settings Tab
function renderSettingsTab() {
    return `
        <div style="display: flex; flex-direction: column; gap: 1rem; padding: 0.5rem 0;">
            <div>
                <label style="font-size: 0.85rem; color: var(--primary-rose); font-weight: 500; display: block; margin-bottom: 0.4rem;">
                    Tarun's WhatsApp Number (with country code):
                </label>
                <input type="text" id="settingPhone" class="admin-input" 
                       placeholder="e.g. 919876543210" 
                       value="${CONFIG.whatsappNumber || ''}" />
                <span style="font-size: 0.75rem; color: var(--text-muted);">
                    When Shakshi clicks "Send on WhatsApp", it directly opens this chat.
                </span>
            </div>

            <div>
                <label style="font-size: 0.85rem; color: var(--primary-rose); font-weight: 500; display: block; margin-bottom: 0.4rem;">
                    Custom Secret PIN:
                </label>
                <input type="text" id="settingPin" class="admin-input" 
                       placeholder="e.g. 143" 
                       value="${CONFIG.adminPin || '143'}" />
            </div>

            <div>
                <label style="font-size: 0.85rem; color: var(--primary-rose); font-weight: 500; display: block; margin-bottom: 0.4rem;">
                    Cloud Webhook URL (Optional Formspree / Discord / Make):
                </label>
                <input type="text" id="settingWebhook" class="admin-input" 
                       placeholder="https://formspree.io/f/..." 
                       value="${CONFIG.webhookUrl || ''}" />
            </div>

            <button class="btn-primary" onclick="saveSettings()">
                💾 Save Settings
            </button>

            <div style="border-top: 1.5px solid rgba(255, 182, 193, 0.4); padding-top: 1rem; margin-top: 0.5rem;">
                <button class="btn-secondary" style="width: 100%; color: #ff3366; border-color: rgba(255, 51, 102, 0.4);" 
                        onclick="clearAllResponses()">
                    🗑️ Clear All Test History & Responses
                </button>
            </div>
        </div>
    `;
}

// Clear all test responses
function clearAllResponses() {
    if (!confirm("Are you sure you want to clear all response history?")) return;
    localStorage.removeItem('tarun_shakshi_responses');
    localStorage.removeItem('tarun_sakshi_responses');
    romanticAudio.playPop();
    showToast("All test history cleared! ✨");
    renderDashboardScreen('responses');
}

// Save Settings
function saveSettings() {
    const phoneInput = document.getElementById('settingPhone');
    const pinInput = document.getElementById('settingPin');
    const webhookInput = document.getElementById('settingWebhook');

    if (phoneInput) {
        const val = phoneInput.value.replace(/[^0-9]/g, '');
        CONFIG.whatsappNumber = val;
        localStorage.setItem('tarun_whatsapp_phone', val);
    }

    if (pinInput && pinInput.value.trim()) {
        CONFIG.adminPin = pinInput.value.trim();
        localStorage.setItem('tarun_admin_pin', CONFIG.adminPin);
    }

    if (webhookInput) {
        CONFIG.webhookUrl = webhookInput.value.trim();
        localStorage.setItem('tarun_webhook_url', CONFIG.webhookUrl);
    }

    romanticAudio.playPop();
    showToast("Settings saved successfully! ✨");
    renderDashboardScreen('responses');
}
