// ===== SIDEBAR COMPONENT =====
import { navigate } from './router.js';

const navItems = [
  { label: 'Live Feed', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`, route: '/' },
  { label: 'Analytics', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`, route: '/analytics' },
  { label: 'Team Rosters', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`, route: '/rosters' },
  { label: 'Tactical Board', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/><line x1="12" y1="22" x2="12" y2="15.5"/><polyline points="22 8.5 12 15.5 2 8.5"/></svg>`, route: '/tactical' },
  { label: 'History', icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`, route: '/history' }
];

export function renderSidebar(container) {
  container.innerHTML = `
    <div class="sidebar-brand">
      <h1>KINETIC LENS</h1>
      <div class="sidebar-brand-status">
        <span class="status-dot"></span>
        AI ENGINE ACTIVE
      </div>
    </div>

    <nav class="sidebar-nav">
      ${navItems.map(item => `
        <div class="nav-item ${item.route === '/' ? 'active' : ''}" data-route="${item.route}" id="nav-${item.label.toLowerCase().replace(/\s/g, '-')}">
          <span class="nav-icon">${item.icon}</span>
          ${item.label}
        </div>
      `).join('')}
    </nav>

    <div class="sidebar-footer">
      <button class="sidebar-footer-btn" id="btn-export-report">Export Report</button>
    </div>

    <div class="sidebar-meta">
      <div class="sidebar-meta-item" id="btn-system-log">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="18" rx="2"/><line x1="2" y1="9" x2="22" y2="9"/></svg>
        System Log
      </div>
      <div class="sidebar-meta-item" id="btn-support">
        <span class="status-dot status-dot--green" style="width:5px;height:5px;"></span>
        Support
      </div>
    </div>

    <div class="kinetic-scrubber">
      <div class="scrubber-label">Kinetic Scrubber</div>
      <div class="scrubber-track" id="scrubber-track">
        <div class="scrubber-progress" id="scrubber-progress">
          <div class="scrubber-playhead"></div>
        </div>
      </div>
      <div class="scrubber-time">
        <span id="scrubber-current">00:42:18</span>
        <span id="scrubber-total">01:30:00</span>
      </div>
    </div>
  `;

  // Nav click handlers
  container.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      navigate(item.dataset.route);
    });
  });

  // Animate scrubber
  let scrubberProgress = 35;
  let scrubberDirection = 1;
  setInterval(() => {
    scrubberProgress += 0.05 * scrubberDirection;
    if (scrubberProgress > 70 || scrubberProgress < 30) scrubberDirection *= -1;
    const el = document.getElementById('scrubber-progress');
    if (el) el.style.width = `${scrubberProgress}%`;
    
    const mins = Math.floor((scrubberProgress / 100) * 90);
    const secs = Math.floor(((scrubberProgress / 100) * 90 * 60) % 60);
    const currentEl = document.getElementById('scrubber-current');
    if (currentEl) currentEl.textContent = `00:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, 100);
}
