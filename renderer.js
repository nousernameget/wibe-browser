const backBtn = document.getElementById('backBtn');
const forwardBtn = document.getElementById('forwardBtn');
const reloadBtn = document.getElementById('reloadBtn');
const goBtn = document.getElementById('goBtn');
const urlInput = document.getElementById('urlInput');
const webview = document.getElementById('browser');
const status = document.getElementById('status');

function navigate(rawTarget) {
  const target = window.wibe.normalizeUrl(rawTarget);
  webview.loadURL(target);
}

backBtn.addEventListener('click', () => {
  if (webview.canGoBack()) {
    webview.goBack();
  }
});

forwardBtn.addEventListener('click', () => {
  if (webview.canGoForward()) {
    webview.goForward();
  }
});

reloadBtn.addEventListener('click', () => {
  webview.reload();
});

goBtn.addEventListener('click', () => {
  navigate(urlInput.value);
});

urlInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    navigate(urlInput.value);
  }
});

webview.addEventListener('did-start-loading', () => {
  status.textContent = 'Загрузка…';
});

webview.addEventListener('did-stop-loading', () => {
  const currentUrl = webview.getURL();
  urlInput.value = currentUrl;
  status.textContent = currentUrl;

  backBtn.disabled = !webview.canGoBack();
  forwardBtn.disabled = !webview.canGoForward();
});

webview.addEventListener('did-fail-load', (event) => {
  if (event.errorCode !== -3) {
    status.textContent = `Ошибка загрузки (${event.errorCode}): ${event.errorDescription}`;
  }
});

navigate('https://duckduckgo.com');
