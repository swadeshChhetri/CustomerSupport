import React from 'react';
import { createRoot } from 'react-dom/client';
import WidgetApp from './WidgetApp';

const inits = (window as any).__AI_SUPPORT__ ?? [];
const mount = () => {
  const container = document.createElement('div');
  container.id = 'ai-widget-root';
  document.body.appendChild(container);
  createRoot(container).render(<WidgetApp initialInits={inits} />);
};

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  mount();
} else {
  window.addEventListener('DOMContentLoaded', mount);
}
