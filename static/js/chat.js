// =====================================================================
// LUMINA AI WORKSPACE CONFIGURATION AND EVENT CONTROL LAYER
// =====================================================================

const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");
const historyList = document.getElementById("historyList");
const emptyHistory = document.getElementById("emptyHistory");
const welcomeScreen = document.getElementById("welcomeScreen");

// Active Operational Session Token References
let currentChatId = null;
let activeSelectedFileBlob = null;
let voiceRecognitionInstance = null;

window.onload = function () {
    initializeLocalStorageDatabase();
    loadConfigurationSettings();
    renderRecentChatsSidebarList();
    setChatShellVisibility(false);

    // Auto load last session context layer if present across refresh operations
    const historicalFallbackId = localStorage.getItem("lumina_last_active_session_id");
    if (historicalFallbackId && getChatDatabaseObject()[historicalFallbackId]) {
        loadTargetChatConversation(historicalFallbackId);
    }
    scrollChatContainerToBottom();
};

function initializeLocalStorageDatabase() {
    if (!localStorage.getItem("lumina_conversation_repository")) {
        localStorage.setItem("lumina_conversation_repository", JSON.stringify({}));
    }
}

function getChatDatabaseObject() {
    return JSON.parse(localStorage.getItem("lumina_conversation_repository")) || {};
}

function commitDatabaseObjectToStorage(db) {
    localStorage.setItem("lumina_conversation_repository", JSON.stringify(db));
}

function setChatShellVisibility(showConversation) {
    if (welcomeScreen) {
        if (showConversation) {
            welcomeScreen.classList.add("is-hidden");
            setTimeout(() => {
                if (welcomeScreen.classList.contains("is-hidden")) {
                    welcomeScreen.style.display = "none";
                }
            }, 320);
        } else {
            welcomeScreen.style.display = "flex";
            welcomeScreen.classList.remove("is-hidden");
        }
    }

    if (chatBox) {
        chatBox.style.display = showConversation ? "flex" : "none";
        chatBox.classList.toggle("is-visible", showConversation);
    }
}

// Attach event hooks to input keypress sequences safely
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        executeMessageTransmissionSequence();
    }
});
sendBtn.addEventListener("click", executeMessageTransmissionSequence);

// =====================================================================
// FEATURE 1 & 2 - MESSAGE PIPELINE & STRUCTURAL CHAT CONTEXTS
// =====================================================================

async function executeMessageTransmissionSequence() {
    const rawPrompt = input.value.trim();
    if (!rawPrompt && !activeSelectedFileBlob) return;

    // Isolate context if this interaction is the inception point of a new conversation
    if (currentChatId === null) {
        setChatShellVisibility(true);
        currentChatId = "session_" + Date.now();
        const db = getChatDatabaseObject();
        const derivedTitle = rawPrompt ? (rawPrompt.length > 26 ? rawPrompt.substring(0, 26) + "..." : rawPrompt) : "File Analysis Segment";
        
        db[currentChatId] = {
            title: derivedTitle,
            historyHTML: ""
        };
        commitDatabaseObjectToStorage(db);
        localStorage.setItem("lumina_last_active_session_id", currentChatId);
    }

    // Assembly formatting layer configurations
    let renderedMessagePrompt = rawPrompt;
    if (activeSelectedFileBlob) {
        renderedMessagePrompt = `📄 [Attached File: ${activeSelectedFileBlob.name}]<br>` + rawPrompt;
    }

    const userHTMLFragment = `
        <div class="user-message">
            <b>🧑 You</b><br><br>
            ${renderedMessagePrompt}
        </div>
    `;
    chatBox.insertAdjacentHTML("beforeend", userHTMLFragment);
    appendSegmentToActiveStorageHistory(userHTMLFragment);
    renderRecentChatsSidebarList();

    input.value = "";
    scrollChatContainerToBottom();

    // Establish loading interface display node blocks
    const loaderId = "loader_" + Date.now();
    chatBox.insertAdjacentHTML("beforeend", `
        <div class="ai-message" id="${loaderId}">
            <b>🤖 Lumina AI</b><br><br>
            <i class="fa-solid fa-circle-notch fa-spin"></i> Processing sequence payload execution...
        </div>
    `);
    scrollChatContainerToBottom();

    // Assemble packaging payload boundaries for multi part file upload data pipelines
    const formPayload = new FormData();
    formPayload.append("message", rawPrompt);
    formPayload.append("chat_id", currentChatId);
    if (activeSelectedFileBlob) {
        formPayload.append("file", activeSelectedFileBlob);
    }

    // Clear active UI indicators immediately upon submission
    clearAttachedFile();

    try {
        const networkResponse = await fetch("/ask", {
            method: "POST",
            body: formPayload
        });
        const parsedResponseData = await networkResponse.json();
        
        const loaderNode = document.getElementById(loaderId);
        if (loaderNode) loaderNode.remove();

        // Inject container allocation node explicitly targeted for stream typing sequences
        const uniqueResponseNodeId = "ai_stream_" + Date.now();
        const aiResponseContainerHTML = `
            <div class="ai-message">
                <b>🤖 Lumina AI</b><br><br>
                <div id="${uniqueResponseNodeId}"></div>
            </div>
        `;
        chatBox.insertAdjacentHTML("beforeend", aiResponseContainerHTML);
        
        // Execute word by word typing animation loop
        await triggerWordByWordStreamingAnimation(parsedResponseData.reply, uniqueResponseNodeId);
        scrollChatContainerToBottom();
    } catch (err) {
        const loaderNode = document.getElementById(loaderId);
        if (loaderNode) loaderNode.remove();
        chatBox.insertAdjacentHTML("beforeend", `
            <div class="ai-message">
                <b>🤖 Lumina AI</b><br><br>
                ❌ Connection protocol timeout exception processing node request.
            </div>
        `);
        scrollChatContainerToBottom();
    }
}

// =====================================================================
// FEATURE 5, 6 & 7 - PREMIUM PARSING & TYPEWRITER STREAM LOOPS
// =====================================================================

function triggerWordByWordStreamingAnimation(fullTextResponse, targetContainerElementId) {
    return new Promise((resolve) => {
        const container = document.getElementById(targetContainerElementId);
        if (!container) { resolve(); return; }

        const arrayTokens = fullTextResponse.split(" ");
        let loopIndex = 0;
        let cumulativeTextBuffer = "";

        function outputStreamIteration() {
            if (loopIndex < arrayTokens.length) {
                cumulativeTextBuffer += (loopIndex === 0 ? "" : " ") + arrayTokens[loopIndex];
                container.innerHTML = advancedCustomMarkdownParserEngine(cumulativeTextBuffer);
                loopIndex++;
                scrollChatContainerToBottom();
                setTimeout(outputStreamIteration, 25);
            } else {
                // Post parse attachment process: Append actions layer UI panels like Copy buttons
                const structuralActionButtonFooterHTML = `
                    <br>
                    <button class="copy-btn" onclick="copyConversationBubbleText(this)">
                        <i class="fa-solid fa-copy"></i> Copy Response
                    </button>
                `;
                container.insertAdjacentHTML("beforeend", structuralActionButtonFooterHTML);
                
                // Commit final state back into historical data structures safely
                appendSegmentToActiveStorageHistory(container.closest(".ai-message").outerHTML);
                resolve();
            }
        }
        outputStreamIteration();
    });
}

function advancedCustomMarkdownParserEngine(rawMarkdownText) {
    // Sanitizes system boundaries safely
    let html = rawMarkdownText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Feature 7 Syntax Highlighted Visual Code Containers Parser
    html = html.replace(/\`\`\`([a-zA-Z0-9_-]*)\n([\s\S]*?)\`\`\`/g, function(match, lang, code) {
        const cleanLang = lang.trim() || "code";
        return `
            <div class="code-container">
                <div class="code-header-bar">
                    <span class="code-lang-lbl">${cleanLang}</span>
                    <button class="code-copy-action-btn" onclick="copyDirectCodeSnippet(this)">
                        <i class="fa-solid fa-clipboard"></i> Copy
                    </button>
                </div>
                <pre><code>${code.trim()}</code></pre>
            </div>
        `;
    });

    // Semantic formatting layers regex mappings
    html = html.replace(/\`([^`]+)\`/g, '<code>$1</code>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/^&gt;\s!(.+)$/gm, '<blockquote>$1</blockquote>');
    html = html.replace(/^###\s(.+)$/gm, '<h3>$1</h3>');
    html = html.replace(/^##\s(.+)$/gm, '<h2>$1</h2>');
    html = html.replace(/^#\s(.+)$/gm, '<h1>$1</h1>');
    
    // Ordered and Unordered List mapping pipelines
    html = html.replace(/^\s*-\s(.+)$/gm, '<ul><li>$1</li></ul>').replace(/<\/ul>\s*<ul>/g, '');
    html = html.replace(/^\s*\d+\.\s(.+)$/gm, '<ol><li>$1</li></ol>').replace(/<\/ol>\s*<ol>/g, '');
    
    // Parse Markdown tables if present inside response string data streams
    if (html.includes('|')) {
        const rows = html.split('\n');
        let insideTable = false;
        let tableHTML = '<table>';
        
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].trim().startsWith('|')) {
                if (!insideTable) { insideTable = true; }
                const cells = rows[i].split('|').map(c => c.trim()).filter((c, idx, arr) => idx > 0 && idx < arr.length - 1);
                
                if (rows[i].includes('---')) continue; // Skip delimiter row structures
                
                tableHTML += '<tr>' + cells.map(c => `<td>${c}</td>`).join('') + '</tr>';
            } else if (insideTable) {
                insideTable = false;
                tableHTML += '</table>';
                rows[i] = tableHTML + '\n' + rows[i];
                tableHTML = '<table>';
            }
        }
        if (insideTable) { tableHTML += '</table>'; html = rows.join('\n') + tableHTML; }
        else { html = rows.join('\n'); }
    }

    return html.replace(/\n/g, "<br>");
}

// =====================================================================
// FEATURE 1 - FILE PICKER INTEGRATION AND SELECTION ACTIONS
// =====================================================================

function triggerFilePicker() {
    document.getElementById("fileAttachmentInputElement").click();
}

function handleFileAttachmentSelection(event) {
    const file = event.target.files[0];
    if (!file) return;

    activeSelectedFileBlob = file;
    document.getElementById("attachedFileNameDisplay").textContent = file.name;
    document.getElementById("filePreviewStrip").style.display = "block";
}

function clearAttachedFile() {
    activeSelectedFileBlob = null;
    document.getElementById("fileAttachmentInputElement").value = "";
    document.getElementById("filePreviewStrip").style.display = "none";
}

// =====================================================================
// FEATURE 2, 3, 4 & 10 - RECENT CHATS ENGINE (SEARCH/RENAME/DELETE)
// =====================================================================

function renderRecentChatsSidebarList() {
    const db = getChatDatabaseObject();
    const sortedKeys = Object.keys(db).sort().reverse();

    if (sortedKeys.length === 0) {
        emptyHistory.style.display = "block";
        historyList.innerHTML = "";
        return;
    }

    emptyHistory.style.display = "none";
    historyList.innerHTML = "";

    sortedKeys.forEach(id => {
        const item = document.createElement("p");
        item.className = `history-item ${id === currentChatId ? 'active' : ''}`;
        item.textContent = db[id].title;
        item.setAttribute("data-session-key", id);
        item.onclick = function () { loadTargetChatConversation(id); };
        historyList.appendChild(item);
    });
}

function loadTargetChatConversation(id) {
    currentChatId = id;
    localStorage.setItem("lumina_last_active_session_id", id);
    
    const db = getChatDatabaseObject();
    if (db[id]) {
        chatBox.innerHTML = db[id].historyHTML;
        document.getElementById("activeChatTitleHeader").textContent = db[id].title;
        document.getElementById("chatActionMenu").style.display = "flex";
    }
    
    setChatShellVisibility(true);
    renderRecentChatsSidebarList();
    scrollChatContainerToBottom();
}

function newChat() {
    currentChatId = null;
    localStorage.removeItem("lumina_last_active_session_id");
    chatBox.innerHTML = "";
    document.getElementById("activeChatTitleHeader").textContent = "Lumina Core Intelligence";
    document.getElementById("chatActionMenu").style.display = "none";
    setChatShellVisibility(false);
    renderRecentChatsSidebarList();
    input.focus();
}

function triggerRenameActiveChat() {
    if (!currentChatId) return;
    const db = getChatDatabaseObject();
    const newTitle = prompt("Enter a new title for this conversation:", db[currentChatId].title);
    if (newTitle && newTitle.trim()) {
        db[currentChatId].title = newTitle.trim();
        commitDatabaseObjectToStorage(db);
        document.getElementById("activeChatTitleHeader").textContent = newTitle.trim();
        renderRecentChatsSidebarList();
    }
}

function triggerDeleteActiveChat() {
    if (!currentChatId) return;
    if (confirm("Are you sure you want to permanently delete this conversation history?")) {
        const db = getChatDatabaseObject();
        delete db[currentChatId];
        commitDatabaseObjectToStorage(db);
        newChat();
    }
}

function filterRecentChats() {
    const filterQuery = document.getElementById("chatSearchInput").value.toLowerCase().trim();
    const items = historyList.getElementsByClassName("history-item");
    
    for (let item of items) {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(filterQuery) ? "block" : "none";
    }
}

function appendSegmentToActiveStorageHistory(htmlPiece) {
    if (!currentChatId) return;
    const db = getChatDatabaseObject();
    if (db[currentChatId]) {
        db[currentChatId].historyHTML += htmlPiece;
        commitDatabaseObjectToStorage(db);
    }
}

// =====================================================================
// FEATURE 8 - MULTI-LINGUAL VOICE INPUT (TAMIL + ENGLISH)
// =====================================================================

function startVoice() {
    const SpeechConfig = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechConfig) {
        alert("Speech Recognition API is not supported in this browser environment.");
        return;
    }

    const recBtn = document.getElementById("micRecordingControlBtn");

    if (voiceRecognitionInstance) {
        // Toggle action termination state loop execution
        voiceRecognitionInstance.stop();
        return;
    }

    voiceRecognitionInstance = new SpeechConfig();
    // Binds structural parsing logic configurations to extract dual language modules seamlessly
    voiceRecognitionInstance.continuous = false;
    voiceRecognitionInstance.interimResults = false;
    
    // Auto-detect setting or fallback to localized primary values
    voiceRecognitionInstance.lang = "en-US"; 
    
    recBtn.classList.add("recording-active");

    voiceRecognitionInstance.onresult = function (event) {
        const speechToTextOutputText = event.results[0][0].transcript;
        input.value = (input.value ? input.value + " " : "") + speechToTextOutputText;
        input.focus();
    };

    voiceRecognitionInstance.onerror = function () {
        terminateVoiceInstanceUI();
    };

    voiceRecognitionInstance.onend = function () {
        terminateVoiceInstanceUI();
    };

    voiceRecognitionInstance.start();
}

function terminateVoiceInstanceUI() {
    const recBtn = document.getElementById("micRecordingControlBtn");
    if (recBtn) recBtn.classList.remove("recording-active");
    voiceRecognitionInstance = null;
}

// =====================================================================
// FEATURE 9 - MULTI FORMAT DOCUMENT DATA EXPORTER MODULES
// =====================================================================

function toggleExportMenu(e) {
    e.stopPropagation();
    const menu = document.getElementById("exportMenuDropdown");
    menu.style.display = (menu.style.display === "flex") ? "none" : "flex";
}

document.addEventListener("click", () => {
    const menu = document.getElementById("exportMenuDropdown");
    if (menu) menu.style.display = "none";
});

function executeDataExport(formatType) {
    if (!currentChatId) return;
    const db = getChatDatabaseObject();
    const plainInnerText = chatBox.innerText.replace(/Copy Response/g, "");

    // Construct form dynamic processing download trigger endpoints
    const hiddenSubmissionForm = document.createElement("form");
    hiddenSubmissionForm.method = "POST";
    hiddenSubmissionForm.action = "/export/download";

    const fields = {
        "format": formatType,
        "title": db[currentChatId].title,
        "content": plainInnerText
    };

    for (let key in fields) {
        const inputFieldNode = document.createElement("input");
        inputFieldNode.type = "hidden";
        inputFieldNode.name = key;
        inputFieldNode.value = fields[key];
        hiddenSubmissionForm.appendChild(inputFieldNode);
    }

    document.body.appendChild(hiddenSubmissionForm);
    hiddenSubmissionForm.submit();
    document.body.removeChild(hiddenSubmissionForm);
}

// =====================================================================
// FEATURE 11 - SYSTEM ARCHITECTURE MODULES CONFIGS (SETTINGS)
// =====================================================================

function openSettingsModal() {
    document.getElementById("settingsModalContainer").style.display = "flex";
}

function closeSettingsModal() {
    document.getElementById("settingsModalContainer").style.display = "none";
}

function applyUserConfigurationSettings() {
    const theme = document.getElementById("themeSelectField").value;
    const accent = document.getElementById("accentSelectField").value;
    const font = document.getElementById("fontSelectField").value;

    document.body.setAttribute("data-theme", theme);
    document.body.setAttribute("data-accent", accent);
    document.body.setAttribute("data-font", font);

    localStorage.setItem("lumina_cfg_theme", theme);
    localStorage.setItem("lumina_cfg_accent", accent);
    localStorage.setItem("lumina_cfg_font", font);
}

function loadConfigurationSettings() {
    const theme = localStorage.getItem("lumina_cfg_theme") || "dark";
    const accent = localStorage.getItem("lumina_cfg_accent") || "indigo";
    const font = localStorage.getItem("lumina_cfg_font") || "medium";

    document.getElementById("themeSelectField").value = theme;
    document.getElementById("accentSelectField").value = accent;
    document.getElementById("fontSelectField").value = font;

    document.body.setAttribute("data-theme", theme);
    document.body.setAttribute("data-accent", accent);
    document.body.setAttribute("data-font", font);
}

function executeSystemWipePurge() {
    if (confirm("CRITICAL WARNING: This action will completely destroy all local conversation memory streams. Proceed?")) {
        localStorage.clear();
        initializeLocalStorageDatabase();
        newChat();
        closeSettingsModal();
    }
}

// =====================================================================
// FEATURE 12 - CYBER SECURITY TOOLKIT INTEGRATION ENGINES
// =====================================================================

function openSecurityTool(toolType) {
    document.getElementById("securityModalContainer").style.display = "flex";
    
    // Hide panels dynamically to present selection modules safely
    document.getElementById("secPanelPassword").style.display = "none";
    document.getElementById("secPanelCrypto").style.display = "none";
    document.getElementById("secPanelNetwork").style.display = "none";

    const titleEl = document.getElementById("securityToolModalHeaderTitle");

    if (toolType === "password") {
        titleEl.innerHTML = `<i class="fa-solid fa-key"></i> Password Complexity Shield Analyzer`;
        document.getElementById("secPanelPassword").style.display = "block";
    } else if (toolType === "crypto") {
        titleEl.innerHTML = `<i class="fa-solid fa-lock"></i> Cryptographic Mutation Base64 Engine`;
        document.getElementById("secPanelCrypto").style.display = "block";
    } else if (toolType === "network") {
        titleEl.innerHTML = `<i class="fa-solid fa-network-wired"></i> DNS & Networking Packet Header Analyzer`;
        document.getElementById("secPanelNetwork").style.display = "block";
    }
}

function closeSecurityModal() {
    document.getElementById("securityModalContainer").style.display = "none";
}

function runPasswordStrengthAnalysis() {
    const pass = document.getElementById("secPasswordInputField").value;
    const outputMeter = document.getElementById("passStrengthMeterOutput");
    if (!pass) { outputMeter.textContent = "Strength: Awaiting Input..."; return; }

    let metricsScore = 0;
    if (pass.length >= 8) metricsScore++;
    if (/[A-Z]/.test(pass)) metricsScore++;
    if (/[0-9]/.test(pass)) metricsScore++;
    if (/[^A-Za-z0-9]/.test(pass)) metricsScore++;

    const classifications = ["🔴 HIGH RISK (Vulnerable)", "🟠 WEAK CONTEXT", "🟡 MODERATE (Acceptable)", "🟢 SECURE (Strong Vault Quality)"];
    outputMeter.textContent = `Classification Result: ${classifications[Math.min(metricsScore, 3)]}`;
}

function generateComplexPasswordString() {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+=-";
    let tokenBuffer = "";
    for (let i = 0; i < 16; i++) {
        tokenBuffer += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById("secPasswordInputField").value = tokenBuffer;
    runPasswordStrengthAnalysis();
}

async function runCryptoOperation(opType) {
    const textData = document.getElementById("secCryptoTextArea").value;
    const term = document.getElementById("securityTerminalStdoutBox");
    if (!textData) { term.textContent = "STDOUT: Empty validation block data context context."; return; }

    if (opType === "b64e") {
        term.textContent = btoa(textData);
    } else if (opType === "b64d") {
        try { term.textContent = atob(textData); } catch(e) { term.textContent = "Error: Invalid base64 sequence input data."; }
    } else if (opType === "hash") {
        term.textContent = "Hashing... (Generating SHA-256 Vector Matrix via Browser Crypto Pipeline)";
        const msgBuffer = new TextEncoder().encode(textData);
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        term.textContent = `SHA-256 Signature Output:\n${hashHex}`;
    }
}

async function runNetworkSecurityLookup(lookupType) {
    const target = document.getElementById("secNetworkTargetInput").value.trim();
    const term = document.getElementById("securityTerminalStdoutBox");
    if (!target) { term.textContent = "STDOUT: Missing endpoint target parameter configuration vector."; return; }

    term.textContent = "Querying Lumina Security API proxy network modules backend layer...";
    const apiEndpoint = lookupType === "dns" ? "/security/dns" : "/security/header_analyze";
    const payloadKey = lookupType === "dns" ? "domain" : "url";

    try {
        const res = await fetch(apiEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ [payloadKey]: target })
        });
        const data = await res.json();
        term.textContent = data.result;
    } catch(e) {
        term.textContent = `Transmission error executing request protocol pipeline: ${e.toString()}`;
    }
}

// =====================================================================
// GENERAL SHARED WORKSPACE HELPER FUNCTIONS
// =====================================================================

function fillPrompt(textText) {
    input.value = textText;
    input.focus();
}

function copyConversationBubbleText(buttonElement) {
    const elementTextContent = buttonElement.parentElement.innerText.replace(/Copy Response/g, "").trim();
    navigator.clipboard.writeText(elementTextContent);
    const originLabel = buttonElement.innerHTML;
    buttonElement.innerHTML = `<i class="fa-solid fa-check"></i> Copied Content!`;
    setTimeout(() => { buttonElement.innerHTML = originLabel; }, 1800);
}

function copyDirectCodeSnippet(buttonElement) {
    const snippetText = buttonElement.closest(".code-container").querySelector("pre code").innerText;
    navigator.clipboard.writeText(snippetText);
    buttonElement.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
    setTimeout(() => { buttonElement.innerHTML = `<i class="fa-solid fa-clipboard"></i> Copy`; }, 1500);
}

function scrollChatContainerToBottom() {
    chatBox.scrollTop = chatBox.scrollHeight;
}

