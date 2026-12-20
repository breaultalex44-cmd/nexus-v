// ==========================================
// 1. CANVAS MATRIX RAIN BACKGROUND
// ==========================================
const matrixCanvas = document.getElementById('matrix-canvas');
const mCtx = matrixCanvas.getContext('2d');

function resizeMatrixCanvas() {
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
}
resizeMatrixCanvas();
window.addEventListener('resize', resizeMatrixCanvas);

const matrixChars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>[]{}/*=+#';
const fontSize = 14;
let columns = Math.floor(matrixCanvas.width / fontSize);
let drops = Array(columns).fill(1);

function drawMatrixRain() {
    mCtx.fillStyle = 'rgba(3, 5, 10, 0.08)';
    mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

    const newColumns = Math.floor(matrixCanvas.width / fontSize);
    if (newColumns !== columns) {
        columns = newColumns;
        drops = Array(columns).fill(1);
    }

    for (let i = 0; i < drops.length; i++) {
        const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        mCtx.fillStyle = Math.random() > 0.85 ? '#00f0ff' : '#00ff88';
        mCtx.font = fontSize + 'px monospace';
        mCtx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
    requestAnimationFrame(drawMatrixRain);
}
drawMatrixRain();

// ==========================================
// 2. WEB AUDIO API SYNTHESIS ENGINE
// ==========================================
let audioCtx = null;
let audioMuted = false;

function initAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            audioCtx = new AudioContextClass();
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function toggleAudioMute() {
    audioMuted = !audioMuted;
    const btn = document.getElementById('hdr-audio-btn');
    if (audioMuted) {
        btn.innerHTML = '&#128263; Audio: OFF';
        btn.className = 'cyber-btn danger hdr-action-btn';
    } else {
        btn.innerHTML = '&#128266; Audio: ON';
        btn.className = 'cyber-btn purple hdr-action-btn';
        initAudioContext();
    }
}

function playTerminalBeep(freq = 880, duration = 0.03, type = 'sine') {
    if (audioMuted) return;
    initAudioContext();
    if (!audioCtx) return;

    try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
}

function playCommandSound(isError = false) {
    if (audioMuted) return;
    initAudioContext();
    if (!audioCtx) return;

    try {
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        if (isError) {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(60, now + 0.18);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.linearRampToValueAtTime(0.001, now + 0.18);
        } else {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.setValueAtTime(880, now + 0.06);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.linearRampToValueAtTime(0.001, now + 0.12);
        }

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
    } catch (e) {}
}

function playQuantumSubBass(frequency = 92) {
    if (audioMuted) return;
    initAudioContext();
    if (!audioCtx) return;

    try {
        const now = audioCtx.currentTime;

        const subOsc = audioCtx.createOscillator();
        const subGain = audioCtx.createGain();
        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(frequency, now);
        subOsc.frequency.exponentialRampToValueAtTime(frequency * 0.75, now + 1.2);
        subGain.gain.setValueAtTime(0.35, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.3);
        subOsc.connect(subGain);
        subGain.connect(audioCtx.destination);

        const warmOsc = audioCtx.createOscillator();
        const warmGain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        warmOsc.type = 'sawtooth';
        warmOsc.frequency.setValueAtTime(frequency * 1.5, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(frequency * 2.5, now);
        filter.frequency.exponentialRampToValueAtTime(60, now + 1.0);
        warmGain.gain.setValueAtTime(0.12, now);
        warmGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
        warmOsc.connect(filter);
        filter.connect(warmGain);
        warmGain.connect(audioCtx.destination);

        subOsc.start(now);
        subOsc.stop(now + 1.3);
        warmOsc.start(now);
        warmOsc.stop(now + 1.1);
    } catch (e) {}
}

function updateBassSlider(val) {
    document.getElementById('rb-val-bass').innerText = val + ' Hz';
    playQuantumSubBass(parseFloat(val));
}

// ==========================================
// SHOP CATALOG ITEMS DEFINITION MATRIX
// ==========================================
const SHOP_ITEMS = [
    { id: 'ice_breaker', name: 'Quantum ICE-Breaker v3.0', cost: 5000, type: 'usable', desc: 'Instantly bypasses firewall ICE on your currently targeted node with 0% trace penalty.' },
    { id: 'thermal_sink', name: 'Cryo Thermal Liquid Sink', cost: 3500, type: 'usable', desc: 'Cools hardware processing temperature back to ambient 35°C instantly.' },
    { id: 'trace_scrubber', name: 'NSA Trace Scrubber Chipset', cost: 8000, type: 'usable', desc: 'Halves your active network trace accumulation immediately.' },
    { id: 'mining_rig', name: 'ASIC Cryptomining Rig Cluster', cost: 12000, type: 'passive', desc: 'Adds permanent +₿450/min passive income generation to your network.' },
    { id: 'neural_booster', name: 'Neural Processing Injector', cost: 15000, type: 'usable', desc: 'Grants immediate +₿15,000 cash injection and reduces terminal CPU strain.' },
    { id: 'market_manipulator', name: 'GCSE High-Freq Trading Bot', cost: 20000, type: 'usable', desc: 'Forces an instant 20% price pump across all stocks held in your portfolio.' }
];

// ==========================================
// 3. GAME STATE & LOCALSTORAGE PERSISTENCE
// ==========================================
const DEFAULT_GAME_STATE = {
    credits: 18500,
    traces: 0,
    cpu: 18,
    heat: 37,
    rootkitsCount: 0,
    passiveIncome: 0,
    stealthActive: true,
    godMode: false,
    adminUnlocked: false,
    fullCommandActive: false,
    fullCommandMode: 'normally',
    tutorialInteracted: false,
    currentTarget: '194.28.14.2',
    portfolio: {},
    inventory: {},
    nodes: [
        { id: 'n1', name: 'Aegis Defense Node', ip: '194.28.14.2', status: 'Secure', firewall: 'Level 3 ICE', data: 'Military Hardware Specs', hacked: false, opCost: 1500, losses: 55000, earnings: 140000, stockTicker: 'AGIS', stockPrice: 380.00 },
        { id: 'n2', name: 'OmniCorp Databank', ip: '82.165.191.1', status: 'Online', firewall: 'Level 5 Neural Wall', data: 'Financial Records & Cryptokeys', hacked: false, opCost: 4200, losses: 150000, earnings: 950000, stockTicker: 'OMNI', stockPrice: 790.00 },
        { id: 'n3', name: 'Neo-Tokyo Power Grid', ip: '45.33.32.156', status: 'Vulnerable', firewall: 'Level 2 Subroutine', data: 'Substation Control Routines', hacked: false, opCost: 950, losses: 20000, earnings: 110000, stockTicker: 'NEOT', stockPrice: 165.00 },
        { id: 'n4', name: 'Blackmarket Proxy Cluster', ip: '107.189.3.9', status: 'Compromised', firewall: 'None', data: 'Encrypted Darknet Comms', hacked: true, opCost: 500, losses: 10000, earnings: 50000, stockTicker: 'BMARK', stockPrice: 95.00 }
    ],
    stocks: {
        'AGIS': { name: 'Aegis Defense Corp', price: 380.00, change: +3.2 },
        'OMNI': { name: 'OmniCorp Global', price: 790.00, change: +1.5 },
        'NEOT': { name: 'Neo-Tokyo Power', price: 165.00, change: -1.2 },
        'BMARK': { name: 'Blackmarket Syndicate', price: 95.00, change: +4.8 }
    },
    quantumTracks: [
        { id: 't1', title: 'Sub-Zero Velvet (808 Matrix)', bpm: 84, frequency: '432 Hz', status: 'Synced' },
        { id: 't2', title: 'Neon Soul Cipher', bpm: 92, frequency: '528 Hz', status: 'Active' },
        { id: 't3', title: 'Cipher Groove Protocol', bpm: 110, frequency: '741 Hz', status: 'Standby' },
        { id: 't4', title: 'Quantum Melancholy Jam', bpm: 78, frequency: '396 Hz', status: 'Ready' }
    ]
};

let gameState = loadSaveData();

function loadSaveData() {
    try {
        const saved = localStorage.getItem('NEXUS_V_SAVEDATA');
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.warn('LocalStorage error loading state:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_GAME_STATE));
}

function saveGameData() {
    try {
        localStorage.setItem('NEXUS_V_SAVEDATA', JSON.stringify(gameState));
    } catch (e) {
        console.warn('LocalStorage error saving state:', e);
    }
}

function resetSaveData() {
    try {
        localStorage.removeItem('NEXUS_V_SAVEDATA');
    } catch (e) {}
    gameState = JSON.parse(JSON.stringify(DEFAULT_GAME_STATE));
    renderNodes();
    if (document.getElementById('tab-stockmarket').classList.contains('active')) renderStockMarket();
    if (document.getElementById('tab-financials').classList.contains('active')) renderSpreadsheet();
    if (document.getElementById('tab-cyberstore').classList.contains('active')) renderCyberStore();
    appendTerminal('[!] LOCAL STORAGE RESET: Save data wiped. Restored system defaults.', 'log-warning');
    alert('Save data reset successfully.');
}

function switchTab(tabId) {
    document.querySelectorAll('.viewport').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

    if (tabId === 'operations') {
        document.getElementById('tab-operations').classList.add('active');
        document.getElementById('tab-btn-ops').classList.add('active');
    } else if (tabId === 'financials') {
        document.getElementById('tab-financials').classList.add('active');
        document.getElementById('tab-btn-fin').classList.add('active');
        renderSpreadsheet();
    } else if (tabId === 'stockmarket') {
        document.getElementById('tab-stockmarket').classList.add('active');
        document.getElementById('tab-btn-stk').classList.add('active');
        renderStockMarket();
    } else if (tabId === 'quantumrb') {
        document.getElementById('tab-quantumrb').classList.add('active');
        document.getElementById('tab-btn-qrb').classList.add('active');
        renderQuantumRB();
    } else if (tabId === 'cyberstore') {
        document.getElementById('tab-cyberstore').classList.add('active');
        document.getElementById('tab-btn-shp').classList.add('active');
        renderCyberStore();
    }
    if (tutorialActive) updateTutorialHighlight();
}

function renderNodes() {
    const container = document.getElementById('node-list');
    container.innerHTML = '';
    gameState.nodes.forEach(node => {
        const div = document.createElement('div');
        div.className = `target-card ${gameState.currentTarget === node.ip ? 'active' : ''}`;
        div.id = `node-card-${node.id}`;
        div.innerHTML = `
            <div class="target-title">${node.name}</div>
            <div class="target-meta">
                <span>IP: ${node.ip}</span>
                <span style="color: ${node.hacked ? 'var(--accent-emerald)' : 'var(--accent-amber)'};">${node.status}</span>
            </div>
        `;
        div.onclick = () => selectTarget(node);
        container.appendChild(div);
    });

    document.getElementById('stat-credits').innerText = '₿' + gameState.credits.toLocaleString();
    document.getElementById('stat-traces').innerText = gameState.traces + '%';
    document.getElementById('stat-cpu').innerText = gameState.cpu + '%';
    document.getElementById('stat-heat').innerText = gameState.heat + '°C';
    document.getElementById('tele-rootkits').innerText = gameState.rootkitsCount;
    document.getElementById('tele-income').innerText = '₿' + gameState.passiveIncome + ' / min';

    saveGameData();
}

function selectTarget(node) {
    gameState.currentTarget = node.ip;
    document.getElementById('terminal-target-label').innerText = node.ip;
    appendTerminal(`\n[+] Target locked: ${node.name} (${node.ip})`, 'log-info');
    appendTerminal(`    Firewall: ${node.firewall} | Datastore: ${node.data}`, 'log-info');
    renderNodes();
    playTerminalBeep(650, 0.04, 'triangle');
}

function appendTerminal(text, className = '') {
    const terminalOutput = document.getElementById('terminal-output');
    const span = document.createElement('div');
    if (className) span.className = className;
    span.innerText = text;
    terminalOutput.appendChild(span);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

const terminalInput = document.getElementById('terminal-input');
terminalInput.addEventListener('keydown', function(e) {
    playTerminalBeep(1200 + Math.random() * 200, 0.02, 'sine');
    if (e.key === 'Enter') {
        const fullCmd = terminalInput.value.trim();
        terminalInput.value = '';
        if (!fullCmd) return;
        appendTerminal(`root@nexus-v:~# ${fullCmd}`);
        processCommand(fullCmd);
    }
});

function executeWrittenMacro() {
    const input = document.getElementById('macro-command-input');
    const cmd = input.value.trim();
    input.value = '';
    if (!cmd) return;
    appendTerminal(`root@nexus-v:~# ${cmd}`);
    processCommand(cmd);
}

function processCommand(fullCmd) {
    const parts = fullCmd.split(' ');
    let cmd = parts[0].toLowerCase();

    if (cmd === 'macro' && parts[1]) {
        cmd = parts[1].toLowerCase();
    }

    gameState.cpu = Math.min(99, gameState.cpu + 4);
    gameState.heat = Math.min(98, gameState.heat + 1);
    renderNodes();

    if (cmd === 'admin101') {
        if (gameState.adminUnlocked) {
            toggleAdminPanel(true);
            appendTerminal('[+] Admin Panel loaded.', 'log-gold');
        } else {
            document.getElementById('admin-login-modal').style.display = 'flex';
            document.getElementById('admin-pass-input').value = '';
            document.getElementById('admin-pass-input').focus();
            appendTerminal('[!] Security prompt initiated for Admin Panel...', 'log-warning');
        }
        playCommandSound(false);
        return;
    }

    switch (cmd) {
        case 'help':
            playCommandSound(false);
            appendTerminal(`NEXUS-V 42+ COMMAND SUITE:
  [Core Ops]
  1. scan [ip]        2. connect [ip]    3. exploit [mod]   4. exfil
  5. wipe             6. ddos [ip]       7. spoof [ip]      8. rootfs
  9. phish [ip]       10. ransom [ip]    11. mitm           12. backdoor [ip]
  13. scrape          14. cryptomine     15. icebreak       16. sniff
  17. proxy [node]    18. sysmon         19. market         20. nodes

  [12 Action Commands]
  21. zeroday [ip]    22. satlink        23. deeptrace      24. singularity
  25. quantumjam      26. rootkit [ip]   27. syphon [ip]    28. ghostmode
  29. neuralhack [ip] 30. blackout [ip]  31. cloneserver    32. overdrive

  [10 Brand-New Integrated Commands]
  33. overclock       - Boost CPU processing for rapid credit generation
  34. fwbypass [ip]   - Heuristics firewall slicing & target vulnerability
  35. skimmer         - Harvest active corporate ledger skimming accounts
  36. satjam          - Jam orbital satellites to reduce traces by 20%
  37. cryptomine      - Decentralized network cryptomining block solution
  38. botnetflood [ip]- Synchronized botnet DDoS flood on target grid
  39. proxychain      - Rotate global Tor/I2P proxy chain nodes
  40. deepscan        - Deep heuristic sweep across all compromised subnets
  41. quantumlock     - Stabilize quantum locks and drop system temperature
  42. stealthpatch    - Kernel-level stealth patch wiping trace footprint

  [Navigation Shortcuts]
  shop              - Open Official Cyberware Shop tab
  clear             - Clear terminal output buffer`, 'log-info');
            break;

        case 'shop':
            playCommandSound(false);
            switchTab('cyberstore');
            appendTerminal('[+] Cyberware Shop matrix loaded.', 'log-gold');
            break;

        case 'clear':
            playCommandSound(false);
            document.getElementById('terminal-output').innerHTML = '';
            break;

        case 'nodes':
            playCommandSound(false);
            appendTerminal('ACTIVE MATRIX NODES & FIREWALLS:', 'log-info');
            gameState.nodes.forEach(n => {
                appendTerminal(` - ${n.name} | IP: ${n.ip} | Status: ${n.status} | Hacked: ${n.hacked}`);
            });
            break;

        case 'sysmon':
            playCommandSound(false);
            appendTerminal(`SYSTEM DIAGNOSTICS:
 - CPU Load: ${gameState.cpu}% | Thermal: ${gameState.heat}°C
 - Trace Level: ${gameState.traces}% | Credits: ₿${gameState.credits}
 - Rootkits Active: ${gameState.rootkitsCount} | Passive Income: ₿${gameState.passiveIncome}/min`, 'log-info');
            break;

        case 'market':
            playCommandSound(false);
            appendTerminal(`REAL-TIME STOCK EXCHANGE TICKER:
 - AGIS: $${gameState.stocks['AGIS'].price} (${gameState.stocks['AGIS'].change}%)
 - OMNI: $${gameState.stocks['OMNI'].price} (${gameState.stocks['OMNI'].change}%)
 - NEOT: $${gameState.stocks['NEOT'].price} (${gameState.stocks['NEOT'].change}%)
 - BMARK: $${gameState.stocks['BMARK'].price} (${gameState.stocks['BMARK'].change}%)`, 'log-purple');
            break;

        case 'overclock':
            playCommandSound(false);
            appendTerminal('[~] Overclocking CPU processing cores...', 'log-info');
            gameState.heat += 10;
            setTimeout(() => {
                gameState.credits += 2500;
                appendTerminal('[+] Overclock successful! +₿2,500 credits generated.', 'log-success');
                renderNodes();
            }, 800);
            break;

        case 'fwbypass':
            if (!gameState.currentTarget) { playCommandSound(true); appendTerminal('[-] ERROR: No target selected.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Executing heuristics firewall bypass on ${gameState.currentTarget}...`, 'log-warning');
            addTrace(5);
            setTimeout(() => {
                const target = gameState.nodes.find(n => n.ip === gameState.currentTarget);
                target.firewall = 'Sliced & Bypassed';
                target.status = 'Vulnerable (Sliced)';
                appendTerminal(`[+] Firewall successfully bypassed on ${target.name}!`, 'log-success');
                renderNodes();
            }, 900);
            break;

        case 'skimmer':
            playCommandSound(false);
            appendTerminal('[~] Harvesting active ledger skimming accounts...', 'log-info');
            setTimeout(() => {
                let totalSkim = 0;
                gameState.nodes.forEach(n => {
                    if (n.hacked) totalSkim += 1200;
                });
                totalSkim = Math.max(3500, totalSkim);
                gameState.credits += totalSkim;
                appendTerminal(`[+] Skimmer yield collected: ₿${totalSkim.toLocaleString()} transferred.`, 'log-success');
                renderNodes();
            }, 1000);
            break;

        case 'satjam':
            playCommandSound(false);
            appendTerminal('[~] Jamming orbital reconnaissance satellites...', 'log-info');
            setTimeout(() => {
                gameState.traces = Math.max(0, gameState.traces - 20);
                appendTerminal('[+] Satellite uplink jammed! Traces reduced by 20%.', 'log-success');
                renderNodes();
            }, 800);
            break;

        case 'cryptomine':
            playCommandSound(false);
            appendTerminal('[~] Launching decentralized network cryptomining sweep...', 'log-purple');
            gameState.cpu = Math.min(99, gameState.cpu + 15);
            setTimeout(() => {
                gameState.credits += 4000;
                appendTerminal('[+] Cryptomining block solved! +₿4,000 added to wallet.', 'log-success');
                renderNodes();
            }, 1100);
            break;

        case 'botnetflood':
            if (!gameState.currentTarget) { playCommandSound(true); appendTerminal('[-] ERROR: No target selected.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Initiating synchronized botnet DDoS flood on ${gameState.currentTarget}...`, 'log-danger');
            addTrace(18);
            setTimeout(() => {
                appendTerminal('[+] Botnet flood successful! Target infrastructure crippled.', 'log-success');
                impactTargetStock(gameState.currentTarget, -25);
                renderNodes();
            }, 1200);
            break;

        case 'proxychain':
            playCommandSound(false);
            appendTerminal('[~] Rotating global Tor & I2P proxy chain nodes...', 'log-info');
            setTimeout(() => {
                gameState.traces = Math.max(0, gameState.traces - 30);
                appendTerminal('[+] Proxy chain rotated. Trace footprint reduced by 30%.', 'log-success');
                renderNodes();
            }, 700);
            break;

        case 'deepscan':
            playCommandSound(false);
            appendTerminal('[~] Executing deep heuristic scan across all subnetworks...', 'log-info');
            setTimeout(() => {
                let bonus = 0;
                gameState.nodes.forEach(n => {
                    if (n.hacked) bonus += 1500;
                });
                bonus = Math.max(1500, bonus);
                gameState.credits += bonus;
                appendTerminal(`[+] Deep scan complete! Hidden intelligence payloads sold for ₿${bonus.toLocaleString()}.`, 'log-success');
                renderNodes();
            }, 900);
            break;

        case 'quantumlock':
            playCommandSound(false);
            appendTerminal('[~] Engaging quantum sub-network thermal locks...', 'log-purple');
            setTimeout(() => {
                gameState.heat = Math.max(35, gameState.heat - 15);
                appendTerminal('[+] Quantum locks engaged! System thermal temperature dropped by 15°C.', 'log-success');
                renderNodes();
            }, 800);
            break;

        case 'stealthpatch':
            playCommandSound(false);
            appendTerminal('[~] Deploying kernel-level stealth security patch...', 'log-gold');
            setTimeout(() => {
                gameState.traces = 0;
                gameState.stealthActive = true;
                appendTerminal('[+] Stealth patch applied! Traces wiped to 0% and stealth mode active.', 'log-success');
                renderNodes();
            }, 1000);
            break;

        case 'zeroday':
            if (!gameState.currentTarget) { playCommandSound(true); appendTerminal('[-] ERROR: No target selected.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Deploying classified Zero-Day exploit against ${gameState.currentTarget}...`, 'log-warning');
            addTrace(12);
            setTimeout(() => {
                const target = gameState.nodes.find(n => n.ip === gameState.currentTarget);
                target.hacked = true;
                target.status = 'Root Access (0-Day)';
                gameState.credits += 4500;
                appendTerminal(`[+] Zero-day successful! Full root privileges secured. +₿4,500`, 'log-success');
                impactTargetStock(gameState.currentTarget, -18);
                renderNodes();
            }, 1000);
            break;

        case 'satlink':
            playCommandSound(false);
            appendTerminal(`[~] Establishing connection with Low-Earth Orbit military satellites...`, 'log-info');
            setTimeout(() => {
                gameState.credits += 2200;
                gameState.traces = Math.max(0, gameState.traces - 10);
                appendTerminal(`[+] Satellite relay secured! +₿2,200 transferred. Traces reduced by 10%.`, 'log-success');
                renderNodes();
            }, 900);
            break;

        case 'deeptrace':
            if (!gameState.currentTarget) { playCommandSound(true); appendTerminal('[-] ERROR: No target selected.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Running deep vulnerability heuristic scan on ${gameState.currentTarget}...`, 'log-info');
            setTimeout(() => {
                const target = gameState.nodes.find(n => n.ip === gameState.currentTarget);
                appendTerminal(`[+] Firewall weakness located: ${target.firewall} has open port 8080 backdoor.`, 'log-success');
            }, 800);
            break;

        case 'singularity':
            playCommandSound(false);
            appendTerminal(`[!] OVERCLOCKING Quantum mining cores into Singularity Mode...`, 'log-purple');
            setTimeout(() => {
                const mined = 5000;
                gameState.credits += mined;
                gameState.heat += 15;
                appendTerminal(`[+] Singularity mining cycle complete! Generated ₿${mined}. (Thermal +15°C)`, 'log-success');
                renderNodes();
            }, 1200);
            break;

        case 'quantumjam':
            playCommandSound(false);
            appendTerminal(`[~] Broadcasting Quantum Jamming frequencies across target subnets...`, 'log-info');
            setTimeout(() => {
                gameState.traces = Math.max(0, gameState.traces - 25);
                appendTerminal(`[+] Corporate defense feeds jammed! Traces dropped by 25%.`, 'log-success');
                renderNodes();
            }, 800);
            break;

        case 'rootkit':
            const rTarget = gameState.nodes.find(n => n.ip === gameState.currentTarget);
            if (!rTarget || !rTarget.hacked) { playCommandSound(true); appendTerminal('[-] Target must be compromised first.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Planting stealth kernel rootkit on ${rTarget.name}...`, 'log-warning');
            setTimeout(() => {
                gameState.rootkitsCount++;
                gameState.passiveIncome += 350;
                appendTerminal(`[+] Rootkit active! Passive skimming income increased by ₿350/min.`, 'log-success');
                renderNodes();
            }, 1000);
            break;

        case 'syphon':
            const sTarget = gameState.nodes.find(n => n.ip === gameState.currentTarget);
            if (!sTarget || !sTarget.hacked) { playCommandSound(true); appendTerminal('[-] Target requires root access.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Syphoning treasury reserves from ${sTarget.name}...`, 'log-warning');
            addTrace(15);
            setTimeout(() => {
                const bounty = 6000;
                gameState.credits += bounty;
                appendTerminal(`[+] Treasury syphon complete! ₿${bounty} extracted.`, 'log-success');
                impactTargetStock(gameState.currentTarget, -22);
                renderNodes();
            }, 1100);
            break;

        case 'ghostmode':
            playCommandSound(false);
            gameState.stealthActive = true;
            appendTerminal(`[+] Ghost Mode engaged. Trace accumulation suspended for 60 seconds.`, 'log-success');
            document.getElementById('stat-stealth').innerText = 'GHOST MODE';
            document.getElementById('stat-stealth').style.color = 'var(--accent-violet)';
            setTimeout(() => {
                if (!gameState.godMode) {
                    gameState.stealthActive = false;
                    document.getElementById('stat-stealth').innerText = 'STEALTH ACTIVE';
                    document.getElementById('stat-stealth').style.color = 'var(--accent-emerald)';
                }
            }, 60000);
            break;

        case 'neuralhack':
            if (!gameState.currentTarget) { playCommandSound(true); appendTerminal('[-] ERROR: No target selected.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Uplinked to executive neural implants on ${gameState.currentTarget}...`, 'log-purple');
            addTrace(8);
            setTimeout(() => {
                gameState.credits += 3000;
                appendTerminal(`[+] Neural data harvested! Insider trading tips & cryptokeys acquired (+₿3,000).`, 'log-success');
                renderNodes();
            }, 1000);
            break;

        case 'blackout':
            playCommandSound(false);
            appendTerminal('[!] WARNING: Initiating regional power grid blackout...', 'log-danger');
            addTrace(35);
            setTimeout(() => {
                gameState.credits += 8000;
                appendTerminal(`[+] Regional blackout successful! Grid offline, massive payouts secured (+₿8,000).`, 'log-success');
                impactTargetStock(gameState.currentTarget, -30);
                renderNodes();
            }, 1500);
            break;

        case 'cloneserver':
            playCommandSound(false);
            appendTerminal(`[~] Spawning 16 darknet server decoys...`, 'log-info');
            setTimeout(() => {
                gameState.traces = 0;
                appendTerminal(`[+] All decoy servers deployed. Trace footprint completely wiped to 0%!`, 'log-success');
                renderNodes();
            }, 800);
            break;

        case 'overdrive':
            playCommandSound(false);
            appendTerminal(`[!] SYSTEM OVERDRIVE: Terminal processor frequency doubled!`, 'log-purple');
            setTimeout(() => {
                gameState.credits += 4000;
                appendTerminal(`[+] Overdrive cycle finished. Multiplier bonus credited (+₿4,000).`, 'log-success');
                renderNodes();
            }, 1000);
            break;

        case 'scan':
            if (!gameState.currentTarget) { playCommandSound(true); appendTerminal('[-] ERROR: No target selected.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[I] Probing ports on ${gameState.currentTarget}...`, 'log-info');
            setTimeout(() => {
                appendTerminal(`[+] Port 22 (SSH): Open | Port 443 (HTTPS): Vulnerable Proxy`, 'log-success');
                addTrace(3);
            }, 600);
            break;

        case 'brute':
            const targetBrute = gameState.nodes.find(n => n.ip === gameState.currentTarget);
            if (!targetBrute) { playCommandSound(true); appendTerminal('[-] Select a target node first.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Executing brute-force dictionary attack against ${targetBrute.name}...`, 'log-info');
            addTrace(10);
            setTimeout(() => {
                appendTerminal(`[+] Admin credentials acquired for ${targetBrute.ip}`, 'log-success');
                targetBrute.status = 'Compromised';
                renderNodes();
            }, 1000);
            break;

        case 'inject':
            const targetInject = gameState.nodes.find(n => n.ip === gameState.currentTarget);
            if (!targetInject) { playCommandSound(true); appendTerminal('[-] Select a target node first.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Injecting payload into ${targetInject.ip} memory stack...`, 'log-info');
            addTrace(15);
            setTimeout(() => {
                appendTerminal(`[+] Buffer overflow successful. Bypassed ${targetInject.firewall}`, 'log-success');
                targetInject.hacked = true;
                targetInject.status = 'Root Access';
                renderNodes();
            }, 1200);
            break;

        case 'exfil':
            const targetExfil = gameState.nodes.find(n => n.ip === gameState.currentTarget);
            if (!targetExfil || !targetExfil.hacked) { playCommandSound(true); appendTerminal('[-] Target requires root access first.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Extracting: "${targetExfil.data}"...`, 'log-info');
            setTimeout(() => {
                const payout = 3000;
                gameState.credits += payout;
                appendTerminal(`[+] Exfiltration complete! Transferred ₿${payout}.`, 'log-success');
                renderNodes();
            }, 1000);
            break;

        case 'ddos':
            if (!gameState.currentTarget) { playCommandSound(true); appendTerminal('[-] ERROR: No target selected.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[~] Launching botnet UDP amplification flood against ${gameState.currentTarget}...`, 'log-warning');
            addTrace(12);
            setTimeout(() => {
                appendTerminal(`[+] Target servers overwhelmed! Operational losses incurred.`, 'log-success');
                impactTargetStock(gameState.currentTarget, -15);
            }, 1000);
            break;

        case 'ransom':
            if (!gameState.currentTarget) { playCommandSound(true); appendTerminal('[-] ERROR: No target selected.', 'log-danger'); return; }
            playCommandSound(false);
            appendTerminal(`[!] Deploying AES-256 ransomware payload to ${gameState.currentTarget}...`, 'log-danger');
            addTrace(22);
            setTimeout(() => {
                const payout = 4500;
                gameState.credits += payout;
                appendTerminal(`[+] Ransom paid! ₿${payout} transferred to anonymous wallet.`, 'log-success');
                impactTargetStock(gameState.currentTarget, -25);
                renderNodes();
            }, 1200);
            break;

        case 'wipe':
            playCommandSound(false);
            appendTerminal(`[~] Purging local logs and cycling proxy hops...`, 'log-info');
            setTimeout(() => {
                gameState.traces = Math.max(0, gameState.traces - 45);
                renderNodes();
                appendTerminal(`[+] Traces successfully masked.`, 'log-success');
            }, 700);
            break;

        default:
            playCommandSound(true);
            appendTerminal(`[-] Command unrecognized: '${cmd}'. Type 'help' for full framework directory.`, 'log-danger');
    }
}

function addTrace(amount) {
    if (gameState.stealthActive || gameState.godMode) return;
    gameState.traces = Math.min(100, gameState.traces + amount);
    renderNodes();
    if (gameState.traces >= 100) {
        alert('TRACE COMPLETE. Counter-offensive launched by cyber defense agencies. Resetting matrix session...');
        resetSaveData();
    }
}

// ==========================================
// CYBERWARE SHOP & INVENTORY LOGIC
// ==========================================
function renderCyberStore() {
    const catalog = document.getElementById('shop-catalog-list');
    if (!catalog) return;
    catalog.innerHTML = '';
    SHOP_ITEMS.forEach(item => {
        const card = document.createElement('div');
        card.className = 'shop-item-card';
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
                <span style="font-weight:bold; color:var(--accent-cyan); font-size: 0.9rem; font-family: var(--font-mono);">${item.name}</span>
                <span style="color:var(--accent-gold); font-weight:bold; font-size: 0.9rem; font-family: var(--font-mono);">₿${item.cost.toLocaleString()}</span>
            </div>
            <div style="font-size:0.8rem; color:var(--text-secondary); line-height: 1.45; margin-bottom: 12px;">${item.desc}</div>
            <button class="cyber-btn gold" style="width:100%;" onclick="buyShopItem('${item.id}')">ACQUIRE ITEM</button>
        `;
        catalog.appendChild(card);
    });
    renderInventory();
}

function buyShopItem(itemId) {
    const item = SHOP_ITEMS.find(i => i.id === itemId);
    if (!item) return;
    if (gameState.credits < item.cost) {
        alert('Insufficient credits for acquisition.');
        playCommandSound(true);
        return;
    }

    gameState.credits -= item.cost;
    if (item.type === 'passive') {
        gameState.passiveIncome += 450;
        appendTerminal(`[SHOP] Acquired ${item.name}! Permanent +₿450/min passive income active.`, 'log-gold');
    } else {
        if (!gameState.inventory) gameState.inventory = {};
        gameState.inventory[itemId] = (gameState.inventory[itemId] || 0) + 1;
        appendTerminal(`[SHOP] Acquired ${item.name}. Transferred to Inventory Storage.`, 'log-gold');
    }
    renderNodes();
    renderCyberStore();
    playCommandSound(false);
}

function renderInventory() {
    const invContainer = document.getElementById('shop-inventory-list');
    if (!invContainer) return;
    invContainer.innerHTML = '';

    if (!gameState.inventory || Object.keys(gameState.inventory).length === 0) {
        invContainer.innerHTML = `<div class="dim-note">No active cyberware items held in inventory storage.</div>`;
        return;
    }

    let hasItems = false;
    for (let id in gameState.inventory) {
        const qty = gameState.inventory[id];
        if (qty <= 0) continue;
        hasItems = true;
        const item = SHOP_ITEMS.find(i => i.id === id);
        if (!item) continue;

        const div = document.createElement('div');
        div.className = 'inventory-item';
        div.innerHTML = `
            <div>
                <div style="font-weight:bold; color:var(--accent-emerald); font-size: 0.84rem; font-family: var(--font-mono);">${item.name} (x${qty})</div>
                <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:2px;">${item.desc}</div>
            </div>
            <button class="cyber-btn purple" style="padding:6px 12px; font-size: 0.7rem;" onclick="useInventoryItem('${id}')">Deploy</button>
        `;
        invContainer.appendChild(div);
    }

    if (!hasItems) {
        invContainer.innerHTML = `<div class="dim-note">No active cyberware items held in inventory storage.</div>`;
    }
}

function useInventoryItem(id) {
    if (!gameState.inventory || !gameState.inventory[id] || gameState.inventory[id] <= 0) return;
    gameState.inventory[id]--;
    if (gameState.inventory[id] === 0) delete gameState.inventory[id];

    if (id === 'ice_breaker') {
        const target = gameState.nodes.find(n => n.ip === gameState.currentTarget);
        if (target) {
            target.hacked = true;
            target.status = 'Root Access (ICE-Breaker)';
            appendTerminal(`[ITEM DEPLOYED] Quantum ICE-Breaker compromised target ${target.ip} with 0% trace!`, 'log-success');
        } else {
            appendTerminal('[ITEM DEPLOYED] Quantum ICE-Breaker executed.', 'log-success');
        }
    } else if (id === 'thermal_sink') {
        gameState.heat = 35;
        appendTerminal('[ITEM DEPLOYED] Cryo Thermal Sink flushed system heat down to ambient 35°C.', 'log-success');
    } else if (id === 'trace_scrubber') {
        gameState.traces = Math.max(0, Math.floor(gameState.traces / 2));
        appendTerminal('[ITEM DEPLOYED] NSA Trace Scrubber halved your active trace footprint!', 'log-success');
    } else if (id === 'neural_booster') {
        gameState.credits += 15000;
        gameState.cpu = Math.max(10, gameState.cpu - 20);
        appendTerminal('[ITEM DEPLOYED] Neural Processing Injector granted +₿15,000 cash injection!', 'log-success');
    } else if (id === 'market_manipulator') {
        for (let ticker in gameState.stocks) {
            gameState.stocks[ticker].price *= 1.20;
            gameState.stocks[ticker].change += 20.0;
        }
        appendTerminal('[ITEM DEPLOYED] High-Freq Trading Bot pumped all stock portfolio values by 20%!', 'log-gold');
        if (document.getElementById('tab-stockmarket').classList.contains('active')) renderStockMarket();
    }

    renderNodes();
    renderCyberStore();
    playCommandSound(false);
}

// Spreadsheet View
function renderSpreadsheet() {
    const container = document.getElementById('spreadsheet-view');
    let html = `
        <table class="sheet-table">
            <tr>
                <th>Target Corp</th>
                <th>Op Cost / Day</th>
                <th>Annual Losses</th>
                <th>Earnings</th>
                <th>Rootkit Skim</th>
            </tr>
    `;
    gameState.nodes.forEach(n => {
        html += `
            <tr>
                <td><b>${n.name}</b> (${n.stockTicker})</td>
                <td>₿${n.opCost.toLocaleString()}</td>
                <td style="color: var(--accent-rose);">₿${n.losses.toLocaleString()}</td>
                <td style="color: var(--accent-emerald);">₿${n.earnings.toLocaleString()}</td>
                <td style="color: var(--accent-amber);">${n.hacked ? 'Active' : 'Locked'}</td>
            </tr>
        `;
    });
    html += `</table>`;
    container.innerHTML = html;

    document.getElementById('infrastructure-details').innerHTML = `
        <div style="font-weight: bold; color: var(--accent-cyan); margin-bottom: 10px; font-family: var(--font-mono);">INFRASTRUCTURE LOSS ANALYSIS</div>
        <p style="font-size: 0.82rem; line-height: 1.65; color: var(--text-secondary);">
            Corporate targets maintain massive operational overhead. Launching ransomware, zero-day exploits, or syphon attacks directly spikes corporate financial losses, depressing their stock value on the GCSE exchange.
        </p>
        <div style="margin-top: 15px; font-size: 0.8rem; line-height: 1.75; color: var(--text-secondary); font-family: var(--font-mono);">
            <div>&bull; Active Rootkits Skimming: <span style="color: var(--accent-emerald);">${gameState.rootkitsCount} nodes</span></div>
            <div>&bull; Total Passive Revenue: <span style="color: var(--accent-amber);">₿${gameState.passiveIncome} / min</span></div>
            <div>&bull; Market Vulnerability Index: <span style="color: var(--accent-cyan);">84.2 / 100</span></div>
        </div>
    `;
}

// Stock Market & Portfolio
function renderStockMarket() {
    const marketList = document.getElementById('stock-market-list');
    marketList.innerHTML = '';

    for (let ticker in gameState.stocks) {
        let stock = gameState.stocks[ticker];
        let div = document.createElement('div');
        div.className = 'stock-row';
        div.id = `stock-row-${ticker}`;
        div.innerHTML = `
            <div>
                <div class="stock-ticker">${ticker} - ${stock.name}</div>
                <div style="font-size: 0.75rem; color: var(--text-secondary); font-family: var(--font-mono);">Price: <span class="stock-price ${stock.change < 0 ? 'down' : ''}">$${stock.price.toFixed(2)} (${stock.change > 0 ? '+' : ''}${stock.change}%)</span></div>
            </div>
            <div style="display: flex; gap: 6px;">
                <button class="cyber-btn" id="btn-buy-${ticker}" onclick="buyStock('${ticker}')">Buy (10)</button>
                <button class="cyber-btn danger" id="btn-sell-${ticker}" onclick="sellStock('${ticker}')">Sell (10)</button>
            </div>
        `;
        marketList.appendChild(div);
    }
    renderPortfolio();
}

function buyStock(ticker) {
    let stock = gameState.stocks[ticker];
    let cost = stock.price * 10;
    if (gameState.credits < cost) { alert('Insufficient credits.'); return; }
    gameState.credits -= cost;
    gameState.portfolio[ticker] = (gameState.portfolio[ticker] || 0) + 10;
    renderStockMarket();
    renderNodes();
    playCommandSound(false);
}

function sellStock(ticker) {
    if (!gameState.portfolio[ticker] || gameState.portfolio[ticker] < 10) { alert('No shares held.'); return; }
    let stock = gameState.stocks[ticker];
    let revenue = stock.price * 10;
    gameState.credits += revenue;
    gameState.portfolio[ticker] -= 10;
    if (gameState.portfolio[ticker] === 0) delete gameState.portfolio[ticker];
    renderStockMarket();
    renderNodes();
    playCommandSound(false);
}

function renderPortfolio() {
    const pList = document.getElementById('portfolio-list');
    let html = '';
    let totalVal = 0;

    if (Object.keys(gameState.portfolio).length === 0) {
        html = 'No active shares held.';
    } else {
        for (let ticker in gameState.portfolio) {
            let shares = gameState.portfolio[ticker];
            let val = shares * gameState.stocks[ticker].price;
            totalVal += val;
            html += `<div><b>${ticker}:</b> ${shares} shares ($${val.toFixed(2)})</div>`;
        }
    }
    pList.innerHTML = html;
    document.getElementById('portfolio-cash').innerText = '₿' + gameState.credits.toLocaleString();
    document.getElementById('portfolio-val').innerText = '₿' + totalVal.toFixed(2);
}

function impactTargetStock(ip, deltaPercent) {
    let node = gameState.nodes.find(n => n.ip === ip);
    if (!node) return;
    let ticker = node.stockTicker;
    if (gameState.stocks[ticker]) {
        gameState.stocks[ticker].change += deltaPercent;
        gameState.stocks[ticker].price = Math.max(10, gameState.stocks[ticker].price * (1 + deltaPercent / 100));
    }
    saveGameData();
}

// Quantum R&B Section
function renderQuantumRB() {
    const container = document.getElementById('rb-track-list');
    container.innerHTML = '';
    gameState.quantumTracks.forEach(track => {
        const div = document.createElement('div');
        div.className = 'rb-track-card';
        div.innerHTML = `
            <div style="width: 100%;">
                <div style="font-weight: bold; color: var(--accent-violet); font-family: var(--font-mono);">${track.title}</div>
                <div style="font-size: 0.74rem; color: var(--text-secondary); margin-top: 4px; display: flex; justify-content: space-between; font-family: var(--font-mono);">
                    <span>BPM: ${track.bpm} | Freq: ${track.frequency}</span>
                    <span style="color: var(--accent-cyan);">${track.status}</span>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function broadcastQuantumRB() {
    const logOut = document.getElementById('rb-log-output');
    const time = new Date().toLocaleTimeString();
    const div = document.createElement('div');
    div.innerHTML = `<span style="color: var(--accent-violet);">[${time}]</span> Quantum R&amp;B frequency broadcasted! Encrypted harmonic subnets synchronized.`;
    logOut.appendChild(div);
    logOut.scrollTop = logOut.scrollHeight;
    gameState.credits += 600;
    renderNodes();

    const bassFreq = parseFloat(document.getElementById('slider-sub-bass').value) || 92;
    playQuantumSubBass(bassFreq);
}

// Passive Income & Thermal Ticker
setInterval(() => {
    gameState.heat = Math.max(35, gameState.heat + (Math.random() > 0.5 ? 1 : -1));
    if (gameState.rootkitsCount > 0 || gameState.passiveIncome > 0) {
        gameState.credits += Math.round((gameState.passiveIncome || (gameState.rootkitsCount * 350)) / 12);
    }
    renderNodes();
}, 5000);

renderNodes();

const targetNode = gameState.nodes.find(n => n.ip === gameState.currentTarget) || gameState.nodes[0];
selectTarget(targetNode);

/* ==========================================================================
   ADMIN PANEL & ADVANCED FULL COMMAND AUTOPILOT ENGINE
   ========================================================================== */

function submitAdminPassword() {
    const pass = document.getElementById('admin-pass-input').value;
    if (pass === 'boogie2007') {
        gameState.adminUnlocked = true;
        document.getElementById('admin-login-modal').style.display = 'none';
        document.getElementById('hdr-admin-btn').style.display = 'inline-block';
        toggleAdminPanel(true);
        appendTerminal('[+] ACCESS GRANTED: Admin Panel & Full Command unlocked!', 'log-gold');
        playCommandSound(false);
    } else {
        alert('ACCESS DENIED: Invalid Admin Password.');
        document.getElementById('admin-pass-input').value = '';
        playCommandSound(true);
    }
}

function closeAdminLoginModal() {
    document.getElementById('admin-login-modal').style.display = 'none';
}

function toggleAdminPanel(show) {
    const panel = document.getElementById('admin-panel-overlay');
    panel.style.display = show ? 'flex' : 'none';
}

function setFullCommandMode(mode) {
    gameState.fullCommandMode = mode;
    document.querySelectorAll('.mode-select-btn').forEach(btn => btn.classList.remove('active-mode'));
    if (mode === 'normally') document.getElementById('mode-btn-normal').classList.add('active-mode');
    if (mode === 'expertise') document.getElementById('mode-btn-expertise').classList.add('active-mode');
    if (mode === 'professionalism') document.getElementById('mode-btn-pro').classList.add('active-mode');
    appendTerminal(`[ADMIN] Autopilot Mode updated to: ${mode.toUpperCase()}`, 'log-gold');
    saveGameData();
}

let fullCommandLoopTimer = null;

function toggleFullCommand() {
    gameState.fullCommandActive = !gameState.fullCommandActive;
    const btn = document.getElementById('btn-toggle-fullcommand');
    const statusTxt = document.getElementById('fullcommand-status-text');

    if (gameState.fullCommandActive) {
        btn.innerText = "DISABLE FULL COMMAND";
        btn.className = "cyber-btn danger admin-autopilot-btn";
        statusTxt.innerText = `AUTOPILOT: ACTIVE (${gameState.fullCommandMode.toUpperCase()})`;
        statusTxt.style.borderColor = "var(--accent-emerald)";
        statusTxt.style.color = "var(--accent-emerald)";
        document.getElementById('tut-cursor').style.display = 'block';
        appendTerminal('[+] FULL COMMAND AUTOPILOT INITIALIZED.', 'log-gold');
        runFullCommandLoop();
    } else {
        btn.innerText = "ENABLE FULL COMMAND";
        btn.className = "cyber-btn gold admin-autopilot-btn";
        statusTxt.innerText = "AUTOPILOT: INACTIVE";
        statusTxt.style.borderColor = "var(--accent-rose)";
        statusTxt.style.color = "var(--accent-rose)";
        document.getElementById('tut-cursor').style.display = 'none';
        if (fullCommandLoopTimer) clearTimeout(fullCommandLoopTimer);
        appendTerminal('[!] FULL COMMAND AUTOPILOT DISENGAGED.', 'log-warning');
    }
    saveGameData();
}

function runFullCommandLoop() {
    if (!gameState.fullCommandActive) return;

    const mode = gameState.fullCommandMode;
    let actionSequence = [];

    if (mode === 'normally') {
        actionSequence = [
            { tab: 'operations', selector: '#node-card-n1', action: () => selectTarget(gameState.nodes[0]) },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'scan' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'zeroday' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'syphon' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'wipe' }
        ];
    } else if (mode === 'expertise') {
        actionSequence = [
            { tab: 'operations', selector: '#node-card-n2', action: () => selectTarget(gameState.nodes[1]) },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'zeroday' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'rootkit' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'satlink' },
            { tab: 'stockmarket', selector: '#tab-btn-stk', action: () => switchTab('stockmarket') },
            { tab: 'stockmarket', selector: '#btn-buy-AGIS', action: () => buyStock('AGIS') },
            { tab: 'operations', selector: '#tab-btn-ops', action: () => switchTab('operations') },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'singularity' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'cloneserver' }
        ];
    } else if (mode === 'professionalism') {
        actionSequence = [
            { tab: 'operations', selector: '#node-card-n3', action: () => selectTarget(gameState.nodes[2]) },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'deeptrace' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'ghostmode' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'neuralhack' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'blackout' },
            { tab: 'financials', selector: '#tab-btn-fin', action: () => switchTab('financials') },
            { tab: 'stockmarket', selector: '#tab-btn-stk', action: () => switchTab('stockmarket') },
            { tab: 'stockmarket', selector: '#btn-buy-OMNI', action: () => buyStock('OMNI') },
            { tab: 'quantumrb', selector: '#tab-btn-qrb', action: () => switchTab('quantumrb') },
            { tab: 'quantumrb', selector: '#btn-broadcast-rb', action: () => broadcastQuantumRB() },
            { tab: 'cyberstore', selector: '#tab-btn-shp', action: () => switchTab('cyberstore') },
            { tab: 'operations', selector: '#tab-btn-ops', action: () => switchTab('operations') },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'overdrive' },
            { tab: 'operations', selector: '#terminal-input', typeCmd: 'cloneserver' }
        ];
    }

    let seqIdx = 0;
    function executeNextInSeq() {
        if (!gameState.fullCommandActive) return;

        const step = actionSequence[seqIdx];
        if (step.tab) switchTab(step.tab);

        animateCursorTo(step.selector, () => {
            if (step.typeCmd) {
                typeInTerminal(step.typeCmd, () => {
                    processCommand(step.typeCmd);
                    finishStep();
                });
            } else if (step.action) {
                step.action();
                finishStep();
            } else {
                finishStep();
            }
        });

        function finishStep() {
            seqIdx = (seqIdx + 1) % actionSequence.length;
            fullCommandLoopTimer = setTimeout(executeNextInSeq, 1200);
        }
    }

    executeNextInSeq();
}

/* ADMIN CHEAT FUNCTIONS */
function adminAddCredits(amt) {
    gameState.credits += amt;
    renderNodes();
    appendTerminal(`[ADMIN CHEAT] Added ₿${amt.toLocaleString()} credits!`, 'log-gold');
}

function adminResetTrace() {
    gameState.traces = 0;
    renderNodes();
    appendTerminal(`[ADMIN CHEAT] Traces completely wiped to 0%!`, 'log-gold');
}

function adminToggleGodMode() {
    gameState.godMode = !gameState.godMode;
    const btn = document.getElementById('admin-godmode-btn');
    btn.innerText = `God Stealth: ${gameState.godMode ? 'ON' : 'OFF'}`;
    if (gameState.godMode) {
        document.getElementById('stat-stealth').innerText = 'GOD MODE';
        document.getElementById('stat-stealth').style.color = 'var(--accent-gold)';
        appendTerminal(`[ADMIN CHEAT] GOD STEALTH ENGAGED (Infinite trace immunity).`, 'log-gold');
    } else {
        document.getElementById('stat-stealth').innerText = 'STEALTH ACTIVE';
        document.getElementById('stat-stealth').style.color = 'var(--accent-emerald)';
    }
}

function adminMaxRootkits() {
    gameState.rootkitsCount = 10;
    gameState.passiveIncome = 3500;
    renderNodes();
    appendTerminal(`[ADMIN CHEAT] 10 Max Rootkits deployed! Passive income boost active.`, 'log-gold');
}

function adminHackAllNodes() {
    gameState.nodes.forEach(n => {
        n.hacked = true;
        n.status = 'Root Access (Admin)';
    });
    renderNodes();
    appendTerminal(`[ADMIN CHEAT] All network target nodes fully compromised!`, 'log-gold');
}

function adminCrashMarket() {
    for (let t in gameState.stocks) {
        gameState.stocks[t].price = Math.max(5, gameState.stocks[t].price * 0.2);
        gameState.stocks[t].change = -45.0;
    }
    if (document.getElementById('tab-stockmarket').classList.contains('active')) renderStockMarket();
    appendTerminal(`[ADMIN CHEAT] Global stock exchange crashed by 80%! Short positions maximized.`, 'log-gold');
}

function adminPumpPortfolio() {
    for (let t in gameState.stocks) {
        gameState.stocks[t].price *= 2.5;
        gameState.stocks[t].change = +150.0;
    }
    if (document.getElementById('tab-stockmarket').classList.contains('active')) renderStockMarket();
    appendTerminal(`[ADMIN CHEAT] All corporate stock valuations hyper-pumped 250%!`, 'log-gold');
}

function adminSuperOverdrive() {
    gameState.credits += 100000;
    gameState.passiveIncome += 2000;
    renderNodes();
    appendTerminal(`[ADMIN CHEAT] SUPER OVERDRIVE ACTIVATED (+₿100k Cash & +₿2k/min Income).`, 'log-gold');
}

/* ==========================================================================
   WORLD-CLASS INTERACTIVE TUTORIAL ENGINE & COMMANDER AI
   ========================================================================== */

let currentTutorialStep = 0;
let tutorialActive = false;
let commanderMode = false;
let commanderTimer = null;
let autoDismissTimer = null;

const tutorialSteps = [
    {
        title: "1. Target Vector Selection",
        desc: "Select a target node from the matrix to target an IP. Notice how locking 'Aegis Defense Node' populates the terminal.",
        tab: "operations",
        targetId: "node-card-n1",
        action: () => { selectTarget(gameState.nodes[0]); },
        commanderAction: (cb) => {
            animateCursorTo("#node-card-n1", () => {
                selectTarget(gameState.nodes[0]);
                cb();
            });
        }
    },
    {
        title: "2. Terminal Command Execution",
        desc: "The terminal executes 42+ commands including core ops, action exploits, and new commands like 'overclock', 'fwbypass', 'skimmer', 'satjam', and 'stealthpatch'. Type 'zeroday' to bypass ICE and earn credits.",
        tab: "operations",
        targetId: "terminal-panel",
        action: () => { processCommand('zeroday'); },
        commanderAction: (cb) => {
            animateCursorTo("#terminal-input", () => {
                typeInTerminal("zeroday", () => {
                    processCommand('zeroday');
                    cb();
                });
            });
        }
    },
    {
        title: "3. Action Macro Console & Telemetry",
        desc: "Macros trigger multi-layered attacks instantly while Telemetry tracks active rootkits, 12-hop Tor/I2P proxies, and passive income/min. Run 'macro syphon' to drain corporate treasuries.",
        tab: "operations",
        targetId: "panel-macro-console",
        action: () => { processCommand('syphon'); },
        commanderAction: (cb) => {
            const inp = document.getElementById('macro-command-input');
            inp.value = "macro syphon";
            animateCursorTo("#btn-run-macro", () => {
                executeWrittenMacro();
                cb();
            });
        }
    },
    {
        title: "4. Corporate Spreadsheets & Skimming",
        desc: "Inspect corporate balance sheets and infrastructure loss ratios in real time. Exploits spike target losses and unlock passive rootkit skimming streams.",
        tab: "financials",
        targetId: "panel-ledger-table",
        action: () => { switchTab('financials'); },
        commanderAction: (cb) => {
            animateCursorTo("#tab-btn-fin", () => {
                switchTab('financials');
                cb();
            });
        }
    },
    {
        title: "5. Cyber-Exchange Stock Trading",
        desc: "Buy or sell shares (such as AGIS, OMNI, NEOT, or BMARK) on the GCSE exchange before or after cyber attacks and blackouts to profit from price swings.",
        tab: "stockmarket",
        targetId: "panel-gcse-exchange",
        action: () => { switchTab('stockmarket'); },
        commanderAction: (cb) => {
            animateCursorTo("#tab-btn-stk", () => {
                switchTab('stockmarket');
                animateCursorTo("#btn-buy-AGIS", () => {
                    buyStock('AGIS');
                    cb();
                });
            });
        }
    },
    {
        title: "6. Portfolio & Dividend Valuation",
        desc: "Monitor your active equity positions, cash reserves, total portfolio valuation, and 6.4% APR compounding dividend yield here.",
        tab: "stockmarket",
        targetId: "panel-portfolio",
        action: () => { switchTab('stockmarket'); },
        commanderAction: (cb) => {
            animateCursorTo("#panel-portfolio", () => {
                cb();
            });
        }
    },
    {
        title: "7. Quantum R&B Frequency Sequencer",
        desc: "Tune sub-bass resonance (20–250 Hz) and groove sync (60–200 BPM) via Web Audio synthesis, and broadcast harmonic signals for +₿600.",
        tab: "quantumrb",
        targetId: "panel-rb-sequencer",
        action: () => { switchTab('quantumrb'); },
        commanderAction: (cb) => {
            animateCursorTo("#tab-btn-qrb", () => {
                switchTab('quantumrb');
                animateCursorTo("#btn-broadcast-rb", () => {
                    broadcastQuantumRB();
                    cb();
                });
            });
        }
    },
    {
        title: "8. Official Cyberware Shop & Inventory",
        desc: "Spend credits on ICE-Breakers, Cryo Thermal Sinks, Trace Scrubbers, ASIC Mining Rigs, Neural Boosters, and High-Freq Trading Bots, then deploy items from Inventory Storage.",
        tab: "cyberstore",
        targetId: "panel-cyberware-catalog",
        action: () => { switchTab('cyberstore'); },
        commanderAction: (cb) => {
            animateCursorTo("#tab-btn-shp", () => {
                switchTab('cyberstore');
                cb();
            });
        }
    },
    {
        title: "9. Audio Controls, Persistence & Admin Override",
        desc: "Mute/unmute Web Audio synthesis in the header, persist progress automatically via localStorage, or enter 'admin101' in the terminal for the Admin Cheat & Autopilot Matrix.",
        tab: "operations",
        targetId: "hdr-audio-btn",
        action: () => { switchTab('operations'); },
        commanderAction: (cb) => {
            animateCursorTo("#hdr-audio-btn", () => {
                cb();
            });
        }
    },
    {
        title: "10. Complete Operational Mastery",
        desc: "You have toured every system in NEXUS-V v12.0! Toggle Commander Mode anytime for automated walk-throughs or click 'Exit Tutorial' to return to free ops.",
        tab: "operations",
        targetId: "hdr-tutorial-btn",
        action: () => { switchTab('operations'); },
        commanderAction: (cb) => {
            animateCursorTo("#tab-btn-ops", () => {
                switchTab('operations');
                cb();
            });
        }
    }
];

function checkInitialTutorialPrompt() {
    if (!gameState.tutorialInteracted) {
        openTutorialModal();
    }
}

function openTutorialModal() {
    if (autoDismissTimer) clearInterval(autoDismissTimer);

    const modal = document.getElementById('tut-init-modal');
    const timerElem = document.getElementById('tut-auto-dismiss-timer');
    modal.style.display = 'flex';
    modal.style.opacity = '1';

    let timeLeft = 10;
    if (timerElem) timerElem.innerText = `Auto-dismissing in ${timeLeft}s...`;

    autoDismissTimer = setInterval(() => {
        timeLeft--;
        if (timerElem) timerElem.innerText = `Auto-dismissing in ${timeLeft}s...`;
        if (timeLeft <= 0) {
            clearInterval(autoDismissTimer);
            declineTutorialSystem(false);
        }
    }, 1000);
}

function declineTutorialSystem(userChoice = true) {
    if (autoDismissTimer) clearInterval(autoDismissTimer);
    if (userChoice) {
        gameState.tutorialInteracted = true;
        saveGameData();
    }
    const modal = document.getElementById('tut-init-modal');
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
    }, 500);
}

function startTutorialSystem() {
    if (autoDismissTimer) clearInterval(autoDismissTimer);
    gameState.tutorialInteracted = true;
    saveGameData();
    declineTutorialSystem(false);
    tutorialActive = true;
    currentTutorialStep = 0;
    document.getElementById('tut-guidance-card').style.display = 'flex';
    document.getElementById('tut-highlight-box').style.display = 'block';
    document.getElementById('tut-cursor').style.display = 'block';
    renderTutorialStep();
}

function exitTutorialSystem() {
    tutorialActive = false;
    commanderMode = false;
    if (commanderTimer) clearTimeout(commanderTimer);
    document.getElementById('tut-guidance-card').style.display = 'none';
    document.getElementById('tut-highlight-box').style.display = 'none';
    if (!gameState.fullCommandActive) {
        document.getElementById('tut-cursor').style.display = 'none';
    }
    const cmdBtn = document.getElementById('tut-commander-btn');
    cmdBtn.classList.remove('commander-btn-active');
    cmdBtn.innerHTML = "&#129302; Commander Mode";
}

function renderTutorialStep() {
    if (!tutorialActive) return;
    const step = tutorialSteps[currentTutorialStep];

    if (step.tab) {
        switchTab(step.tab);
    }

    document.getElementById('tut-step-badge').innerText = `STEP ${currentTutorialStep + 1} / ${tutorialSteps.length}`;
    document.getElementById('tut-title').innerText = step.title;
    document.getElementById('tut-desc').innerText = step.desc;

    const progressPct = ((currentTutorialStep + 1) / tutorialSteps.length) * 100;
    document.getElementById('tut-progress').style.width = `${progressPct}%`;

    updateTutorialHighlight();

    if (commanderMode) {
        runCommanderStep();
    }
}

function updateTutorialHighlight() {
    const step = tutorialSteps[currentTutorialStep];
    if (!step || !step.targetId) return;

    const targetElem = document.getElementById(step.targetId);
    if (!targetElem) return;

    const rect = targetElem.getBoundingClientRect();
    const highlightBox = document.getElementById('tut-highlight-box');

    highlightBox.style.top = `${rect.top - 6}px`;
    highlightBox.style.left = `${rect.left - 6}px`;
    highlightBox.style.width = `${rect.width + 12}px`;
    highlightBox.style.height = `${rect.height + 12}px`;

    if (!commanderMode && !gameState.fullCommandActive) {
        const cursor = document.getElementById('tut-cursor');
        cursor.style.top = `${rect.top + rect.height / 2}px`;
        cursor.style.left = `${rect.left + rect.width / 2}px`;
    }
}

function nextTutorialStep() {
    if (currentTutorialStep < tutorialSteps.length - 1) {
        currentTutorialStep++;
        renderTutorialStep();
    } else {
        exitTutorialSystem();
    }
}

function toggleCommanderMode() {
    commanderMode = !commanderMode;
    const cmdBtn = document.getElementById('tut-commander-btn');
    if (commanderMode) {
        cmdBtn.classList.add('commander-btn-active');
        cmdBtn.innerHTML = "&#129302; Commander AUTO";
        document.getElementById('tut-status-indicator').innerText = "COMMANDER AI ACTIVE";
        document.getElementById('tut-status-indicator').style.color = "var(--accent-violet)";
        runCommanderStep();
    } else {
        cmdBtn.classList.remove('commander-btn-active');
        cmdBtn.innerHTML = "&#129302; Commander Mode";
        document.getElementById('tut-status-indicator').innerText = "LIVE GUIDANCE ACTIVE";
        document.getElementById('tut-status-indicator').style.color = "var(--accent-emerald)";
        if (commanderTimer) clearTimeout(commanderTimer);
    }
}

function runCommanderStep() {
    if (!commanderMode || !tutorialActive) return;
    const step = tutorialSteps[currentTutorialStep];
    if (step && step.commanderAction) {
        step.commanderAction(() => {
            commanderTimer = setTimeout(() => {
                if (commanderMode && tutorialActive) {
                    if (currentTutorialStep < tutorialSteps.length - 1) {
                        currentTutorialStep++;
                        renderTutorialStep();
                    } else {
                        exitTutorialSystem();
                    }
                }
            }, 1800);
        });
    }
}

function animateCursorTo(selector, callback) {
    const elem = document.querySelector(selector);
    if (!elem) { if (callback) callback(); return; }
    const rect = elem.getBoundingClientRect();
    const cursor = document.getElementById('tut-cursor');

    cursor.style.display = 'block';
    cursor.style.top = `${rect.top + rect.height / 2}px`;
    cursor.style.left = `${rect.left + rect.width / 2}px`;

    setTimeout(() => {
        if (callback) callback();
    }, 800);
}

function typeInTerminal(text, callback) {
    const input = document.getElementById('terminal-input');
    input.value = '';
    let idx = 0;
    const interval = setInterval(() => {
        input.value += text[idx];
        playTerminalBeep(1100 + Math.random() * 150, 0.02, 'sine');
        idx++;
        if (idx >= text.length) {
            clearInterval(interval);
            setTimeout(() => {
                input.value = '';
                if (callback) callback();
            }, 300);
        }
    }, 80);
}

window.addEventListener('resize', updateTutorialHighlight);
window.addEventListener('load', checkInitialTutorialPrompt);
