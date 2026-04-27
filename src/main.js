const toolMap = {
  "Chat Tool": "/mcp-tool/chat",
  "Action Tool": "/mcp-tool/action",
  "Status Viewer": "/mcp-tool/status",
};

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const connectionStatus = document.getElementById('connectionStatus');
const activeToolLabel = document.getElementById('activeTool');
const statusMessage = document.getElementById('statusMessage');
const iframeLabel = document.getElementById('iframeLabel');
const iframeDescription = document.getElementById('iframeDescription');
const toolFrame = document.getElementById('toolFrame');
const serverUrlInput = document.getElementById('serverUrl');
const connectButton = document.getElementById('connectButton');
const toolSelect = document.getElementById('toolSelect');
const runToolButton = document.getElementById('runToolButton');
const toolButtons = document.getElementById('toolButtons');

let currentServerUrl = '';
let currentToolKey = '';

function setGeminiStatus() {
  const status = GEMINI_API_KEY ? 'Loaded from Vercel env' : 'Not configured';
  document.getElementById('geminiStatus').textContent = status;
}

function setConnectionStatus(isConnected) {
  connectionStatus.textContent = isConnected ? currentServerUrl : 'Not connected';
}

function setActiveTool(toolKey) {
  currentToolKey = toolKey;
  activeToolLabel.textContent = toolKey || 'None';
  iframeLabel.textContent = toolKey ? `Active session: ${toolKey}` : 'Active session';
  iframeDescription.textContent = toolKey ? `Loaded ${toolKey} from the MCP app server.` : 'No tool loaded yet.';
  toolSelect.value = toolKey;
}

function showStatus(message) {
  statusMessage.textContent = message;
}

function buildToolControls() {
  Object.keys(toolMap).forEach((toolKey) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = toolKey;
    button.addEventListener('click', () => {
      setActiveTool(toolKey);
      runSelectedTool();
    });
    toolButtons.appendChild(button);

    const option = document.createElement('option');
    option.value = toolKey;
    option.textContent = toolKey;
    toolSelect.appendChild(option);
  });
}

function connectToServer() {
  const url = serverUrlInput.value.trim();
  if (!url) {
    showStatus('Enter a valid MCP app server URL first.');
    return;
  }
  currentServerUrl = url.replace(/\/$/, '');
  setConnectionStatus(true);
  showStatus('Connected to MCP app server. Choose a tool to launch.');
}

function getSelectedEndpoint() {
  if (!currentToolKey) {
    return null;
  }
  return toolMap[currentToolKey] || null;
}

async function runSelectedTool() {
  if (!currentServerUrl) {
    showStatus('Please connect to the MCP app server first.');
    return;
  }
  if (!currentToolKey) {
    showStatus('Select a tool before running.');
    return;
  }

  const endpoint = getSelectedEndpoint();
  const targetUrl = `${currentServerUrl}${endpoint}`;
  showStatus(`Calling ${currentToolKey} endpoint...`);

  try {
    await fetch(targetUrl, { method: 'GET' });
    showStatus(`Loaded ${currentToolKey} in the iframe.`);
  } catch (error) {
    showStatus(`Unable to call endpoint; iframe still updated. ${error.message}`);
  }

  toolFrame.src = targetUrl;
}

connectButton.addEventListener('click', connectToServer);
runToolButton.addEventListener('click', () => {
  const selected = toolSelect.value;
  if (selected) {
    setActiveTool(selected);
    runSelectedTool();
  }
});

toolSelect.addEventListener('change', (event) => {
  setActiveTool(event.target.value);
});

setGeminiStatus();
buildToolControls();
showStatus('Ready. Enter server URL and choose a tool.');
