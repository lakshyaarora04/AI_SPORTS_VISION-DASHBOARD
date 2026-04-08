// ===== KINETIC LENS — MAIN ENTRY POINT =====
import './styles/main.css';
import './styles/pages.css';
import { renderSidebar } from './components/sidebar.js';
import { renderHeader } from './components/header.js';
import { registerRoute, initRouter } from './components/router.js';
import { renderLiveFeed } from './pages/livefeed.js';
import { renderHistory } from './pages/history.js';
import { renderTactical } from './pages/tactical.js';
import { renderRosters } from './pages/rosters.js';
import { renderAnalytics } from './pages/analytics.js';

// Initialize app
function init() {
  // Render global components
  const sidebar = document.getElementById('sidebar');
  const header = document.getElementById('top-header');
  const pageContainer = document.getElementById('page-container');

  renderSidebar(sidebar);
  renderHeader(header);

  // Register routes
  registerRoute('/', renderLiveFeed);
  registerRoute('/analytics', renderAnalytics);
  registerRoute('/rosters', renderRosters);
  registerRoute('/tactical', renderTactical);
  registerRoute('/history', renderHistory);

  // Initialize router
  initRouter(pageContainer);
}

// Boot
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
