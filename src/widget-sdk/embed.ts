// src/widget-sdk/embed.ts
// This is the tiny file you publish as widget.js (minified).
(function(window){
  const queue = window.__AI_SUPPORT__ || [];
  function loadWidget() {
    if (window.__ai_widget_loaded) return;
    window.__ai_widget_loaded = true;
    const s = document.createElement('script');
    s.src = (window.AI_WIDGET_SRC || '/widget.bundle.js'); // CDN or host
    s.async = true;
    document.head.appendChild(s);
  }

  // If consumer added options before bundle loads, store them
  window.aiSupportInit = function(opts){
    window.__AI_SUPPORT__ = window.__AI_SUPPORT__ || [];
    window.__AI_SUPPORT__.push(opts);
    loadWidget();
  };

  // If options pushed before this file executes
  if (queue.length) loadWidget();
})(window);
