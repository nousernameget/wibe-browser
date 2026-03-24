const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('wibe', {
  normalizeUrl(input) {
    const trimmed = `${input || ''}`.trim();

    if (!trimmed) {
      return 'https://duckduckgo.com';
    }

    const hasProtocol = /^[a-zA-Z]+:\/\//.test(trimmed);
    if (hasProtocol) {
      return trimmed;
    }

    const looksLikeDomain = /^[\w.-]+\.[a-zA-Z]{2,}([/:?#].*)?$/.test(trimmed);
    if (looksLikeDomain) {
      return `https://${trimmed}`;
    }

    return `https://duckduckgo.com/?q=${encodeURIComponent(trimmed)}`;
  }
});
