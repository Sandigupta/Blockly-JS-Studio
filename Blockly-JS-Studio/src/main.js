
// Removed imports - relying on globals for local execution compatibility
// import { ModernTheme } from './theme.js';
// import { toolbox } from './toolbox.js';
// import { registerCustomBlocks } from './blocks.js';
// import { registerGenerators } from './generator.js';

// Init custom definitions are now global functions
if (window.registerCustomBlocks) window.registerCustomBlocks();
if (window.registerGenerators) window.registerGenerators();

// Global reference to the workspace
let workspace = null;

function init() {
    // Inject Blockly
    // We access globals: 'AppToolbox', 'ModernTheme'
    workspace = Blockly.inject('blocklyDiv', {
        toolbox: window.AppToolbox,
        theme: window.ModernTheme,
        renderer: 'geras',
        grid: {
            spacing: 20,
            length: 3,
            colour: '#f3f4f6',
            snap: true
        },
        zoom: {
            controls: false,
            wheel: true,
            startScale: 1.0,
            maxScale: 3,
            minScale: 0.3,
            scaleSpeed: 1.2
        },
        trashcan: true // Inspired by Demo
    });

    // Handle resizing
    window.addEventListener('resize', onResize, false);
    onResize();
    Blockly.svgResize(workspace);

    // Real-time Code Generation (Inspired by Demo)
    workspace.addChangeListener((event) => {
        if (event.type === Blockly.Events.BLOCK_MOVE ||
            event.type === Blockly.Events.BLOCK_CHANGE ||
            event.type === Blockly.Events.BLOCK_DELETE ||
            event.type === Blockly.Events.VAR_CREATE ||
            event.type === Blockly.Events.VAR_DELETE) {
            generateCode();
        }
    });

    // Setup UI Event Listeners
    setupControls();
}

function onResize() {
    // Container is flex, usually handles itself, but we ensure Blockly redraws
    if (workspace) {
        Blockly.svgResize(workspace);
    }
}

function setupControls() {
    // Zoom Controls
    document.getElementById('btnZoomIn').addEventListener('click', () => {
        workspace.zoomCenter(1);
    });

    document.getElementById('btnZoomOut').addEventListener('click', () => {
        workspace.zoomCenter(-1);
    });

    document.getElementById('btnZoomReset').addEventListener('click', () => {
        workspace.setScale(1);
        workspace.scrollCenter();
    });

    // Main Actions
    document.getElementById('btnGenerate').addEventListener('click', generateCode);
    document.getElementById('btnRun').addEventListener('click', runCode);
    document.getElementById('btnClear').addEventListener('click', clearWorkspace);
    document.getElementById('btnDelete').addEventListener('click', deleteSelected);
    document.getElementById('clearOutputBtn').addEventListener('click', clearOutput);
    document.getElementById('btnCopy').addEventListener('click', copyCode);

    // Persistence
    document.getElementById('btnSave').addEventListener('click', saveWorkspace);
    document.getElementById('btnLoad').addEventListener('click', loadWorkspace);

    // Resizer Logic
    setupResizer();
}

function setupResizer() {
    const resizer = document.getElementById('panelResizer');
    const panel = document.getElementById('bottomPanel');
    const workspaceDiv = document.getElementById('blocklyDiv');

    let isResizing = false;
    let startY, startHeight;

    // Mouse Events
    resizer.addEventListener('mousedown', (e) => startResize(e.clientY));
    document.addEventListener('mousemove', (e) => doResize(e.clientY));
    document.addEventListener('mouseup', endResize);

    // Touch Events (Mobile)
    resizer.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) {
            e.preventDefault(); // Prevent scrolling while dragging
            startResize(e.touches[0].clientY);
        }
    }, { passive: false });

    // Handle dragging outside the handle
    document.addEventListener('touchmove', (e) => {
        if (isResizing && e.touches.length > 0) {
            doResize(e.touches[0].clientY);
        }
    }, { passive: false });

    document.addEventListener('touchend', endResize);

    // Common Handlers
    function startResize(y) {
        isResizing = true;
        startY = y;
        startHeight = panel.offsetHeight; // Get current computed height
        resizer.classList.add('active');

        // Prevent selection while dragging
        document.body.style.userSelect = 'none';
        document.body.style.cursor = 'row-resize';
    }

    function doResize(y) {
        if (!isResizing) return;

        const delta = startY - y;
        const newHeight = startHeight + delta;

        // Constraints
        if (newHeight > 50 && newHeight < (window.innerHeight - 100)) {
            panel.style.height = `${newHeight}px`;
            onResize();
        }
    }

    function endResize() {
        if (isResizing) {
            isResizing = false;
            resizer.classList.remove('active');
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
            // Final resize check
            onResize();
            if (workspace) Blockly.svgResize(workspace);
        }
    }
}

// Persistence Functions
function saveWorkspace() {
    const state = Blockly.serialization.workspaces.save(workspace);
    localStorage.setItem('blocklyWorkspace', JSON.stringify(state));
    alert("Workspace saved!");
}

function loadWorkspace() {
    const json = localStorage.getItem('blocklyWorkspace');
    if (json) {
        if (confirm("Load saved workspace? Current blocks will be overwritten.")) {
            Blockly.serialization.workspaces.load(JSON.parse(json), workspace);
        }
    } else {
        alert("No saved workspace found.");
    }
}

function copyCode() {
    const code = document.getElementById('codePreview').textContent;
    navigator.clipboard.writeText(code).then(() => {
        // Optional user feedback
        const btn = document.getElementById('btnCopy');
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        setTimeout(() => btn.innerHTML = originalHtml, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

function generateCode() {
    // Generate JavaScript code
    // Ensure javascript generator is loaded
    if (!javascript || !javascript.javascriptGenerator) {
        console.error("JavaScript generator not loaded.");
        return;
    }

    try {
        const code = javascript.javascriptGenerator.workspaceToCode(workspace);
        document.getElementById('codePreview').textContent = code;
        return code;
    } catch (e) {
        console.error(e);
        document.getElementById('codePreview').textContent = "// Error generating code:\n" + e;
        return "";
    }
}

function runCode() {
    const code = generateCode();
    if (!code) return;

    // Capture output
    const outputConsole = document.getElementById('outputConsole');

    // Create a sandbox execution environment
    // We override console.log to print to our div
    const originalLog = console.log;
    const logs = [];

    // Custom logger
    const customLog = (...args) => {
        const line = args.join(' ');
        logs.push({ type: 'log', text: line });
        originalLog(...args); // Keep console logging for debugging
        appendToOutput(line, 'log');
    };

    const customError = (...args) => {
        const line = args.join(' ');
        logs.push({ type: 'error', text: line });
        console.error(...args);
        appendToOutput(line, 'error');
    };

    // Prepare clear output if needed or separator
    appendToOutput("--- Running ---", 'log');

    try {
        // Safe-ish eval: use Function with overridden console
        // We wrap code to ensure it runs
        const wrappedCode = `
            try {
                ${code}
            } catch (e) {
                console.error("Runtime Error: " + e.message);
            }
        `;

        // Execute
        // We pass 'console' shim and our custom helpers
        const runFn = new Function('console', 'alert', '__drawChart', wrappedCode);

        // Mock alert as well
        const mockAlert = (msg) => customLog("[Alert]: " + msg);

        // Chart Helper
        const drawChart = (list, color) => {
            if (!Array.isArray(list)) {
                customError("Chart Error: Input is not a list.");
                return;
            }

            // Safety: Handle undefined/null color and ensure list numbers
            const safeColor = (color && color !== 'undefined' && color !== 'null') ? color : '#3b82f6';
            const safeList = list.map(n => Number(n) || 0);

            // Generate HTML for chart
            const maxVal = Math.max(...safeList, 10); // avoid div by zero

            // Container: Add box-sizing and width
            let html = `<div style="width:100%; box-sizing:border-box; display:flex; align-items:flex-end; gap:4px; height:100px; padding:10px; background:#f9fafb; border-radius:8px; border:1px solid #e5e7eb; margin-top:8px;">`;

            safeList.forEach(val => {
                const height = Math.max((val / maxVal) * 100, 5); // min 5%
                html += `<div title="${val}" style="flex:1; background-color:${safeColor}; height:${height}%; border-radius:2px 2px 0 0; min-width:5px;"></div>`;
            });
            html += `</div><div style="font-size:10px; color:#6b7280; text-align:center; margin-bottom:10px;">Data Visualization (${safeList.length} items)</div>`;

            // Append as HTML
            appendToOutput(html, 'html');
        };

        runFn({
            log: customLog,
            error: customError,
            warn: customLog
        }, mockAlert, drawChart);

    } catch (e) {
        appendToOutput("System Error: " + e.message, 'error');
    }
}

function appendToOutput(text, type) {
    const outputConsole = document.getElementById('outputConsole');
    // Remove placeholder if present
    const placeholder = outputConsole.querySelector('.placeholder-text');
    if (placeholder) placeholder.remove();

    const div = document.createElement('div');

    if (type === 'html') {
        div.innerHTML = text; // Render HTML directly
        div.className = 'console-html';
    } else {
        // If text contains HTML tags from style block, we should technically allow it
        // Check if it starts with <span (our style block)
        if (typeof text === 'string' && text.startsWith('<span')) {
            div.innerHTML = `> ${text}`;
        } else {
            div.textContent = `> ${text}`;
        }
        div.className = type === 'error' ? 'console-error' : 'console-log';
    }

    outputConsole.appendChild(div);
    outputConsole.scrollTop = outputConsole.scrollHeight;
}

function clearWorkspace() {
    if (confirm("Are you sure you want to clear the workspace?")) {
        workspace.clear();
        document.getElementById('codePreview').textContent = "// Generated code will appear here...";
        clearOutput();
    }
}

function deleteSelected() {
    // Delete validation
    const selected = Blockly.common.getSelected();
    if (selected) {
        selected.dispose(true); // checkHealing = true
    }
}

function clearOutput() {
    const outputConsole = document.getElementById('outputConsole');
    outputConsole.innerHTML = '<div class="placeholder-text">Run your code to see results...</div>';
}

// Initialize on load
window.addEventListener('load', init);
