// ===== PLAYER DOSSIERS (TEAM ROSTERS) PAGE =====
import { players } from '../data/mockData.js';

export function renderRosters(container) {
  container.innerHTML = `
    <div class="rosters-page">
      <div class="rosters-header animate-in">
        <div class="rosters-title-row">
          <h1 class="rosters-title">PLAYER DOSSIERS</h1>
          <span class="badge badge--cyan">
            <span class="status-dot" style="width:5px;height:5px;margin-right:4px;"></span>
            LIVE SYNC ENABLED
          </span>
        </div>
        <div class="rosters-controls">
          <button class="btn btn--ghost" id="btn-filter-position">
            FILTER BY POSITION
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button class="btn btn--ghost" id="btn-sort-efficiency">
            SORT: EFFICIENCY
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>
          </button>
        </div>
      </div>

      <div class="player-cards-grid">
        ${players.map((player, i) => `
          <div class="player-card animate-in animate-in-delay-${Math.min(i + 1, 6)}" id="player-card-${player.id}">
            <div class="player-card-image">
              <img src="${player.image}" alt="${player.name}" loading="lazy" />
              <div class="player-number">${player.number}</div>
              ${player.injured ? `<div class="player-injured-badge badge badge--red">INJURED · ${player.injuredDays} Days</div>` : ''}
              ${!player.injured ? '<div class="player-status-indicator player-status--active"></div>' : ''}
            </div>
            <div class="player-card-body">
              <h3 class="player-name">${player.name.toUpperCase()}</h3>
              <div class="player-position">${player.position}</div>
              
              <div class="player-gauge-row">
                <div class="player-gauge" id="gauge-${player.id}">
                  <svg viewBox="0 0 80 80" width="60" height="60">
                    <circle cx="40" cy="40" r="34" class="gauge-track" />
                    <circle cx="40" cy="40" r="34" class="gauge-fill" 
                      stroke="${player.efficiency >= 90 ? 'var(--accent-green)' : player.efficiency >= 80 ? 'var(--accent-blue)' : 'var(--accent-orange)'}"
                      stroke-dasharray="${2 * Math.PI * 34}"
                      stroke-dashoffset="${2 * Math.PI * 34 * (1 - player.efficiency / 100)}" />
                  </svg>
                  <div class="gauge-label">
                    <span class="gauge-value" style="color:${player.efficiency >= 90 ? 'var(--accent-green)' : player.efficiency >= 80 ? 'var(--accent-blue)' : 'var(--accent-orange)'};">${player.efficiency}%</span>
                  </div>
                </div>
                <div class="player-stats-col">
                  <div class="player-stat-item">
                    <span class="player-stat-label">MINUTES PLAYED</span>
                    <span class="player-stat-value">${player.minutesPlayed}</span>
                  </div>
                  <div class="player-stat-item">
                    <span class="player-stat-label">DISTANCE</span>
                    <span class="player-stat-value">${player.distance}</span>
                  </div>
                </div>
              </div>

              <a href="#" class="player-analytics-link" id="analytics-${player.id}">VIEW FULL ANALYTICS</a>
            </div>
          </div>
        `).join('')}

        <!-- Register New Player Card -->
        <div class="player-card player-card--add animate-in animate-in-delay-6" id="btn-register-player">
          <div class="add-player-content">
            <div class="add-player-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </div>
            <span class="add-player-text">REGISTER NEW PLAYER</span>
          </div>
        </div>
      </div>

      <!-- Bottom Status Bar -->
      <div class="roster-status-bar animate-in animate-in-delay-6">
        <div class="status-bar-item">
          <span class="status-bar-label">GPU UTILIZATION</span>
          <span class="status-bar-value" style="color:var(--accent-green);">99.8%</span>
        </div>
        <div class="status-bar-divider"></div>
        <div class="status-bar-item">
          <span class="status-bar-label">PROCESSING LATENCY</span>
          <span class="status-bar-value">0.04<small>ms</small></span>
        </div>
        <div class="status-bar-divider"></div>
        <div class="status-bar-item">
          <span class="status-bar-label">TRACKED PLAYERS</span>
          <span class="status-bar-value">124/124</span>
        </div>
        <div class="status-bar-spacer"></div>
        <div class="status-bar-badge">
          <span style="color:var(--accent-orange);font-weight:600;font-size:0.7rem;">KINETIC ENGINE V2.4</span>
          <div class="engine-bars">
            <span class="engine-bar" style="height:12px;background:var(--accent-blue);"></span>
            <span class="engine-bar" style="height:18px;background:var(--accent-cyan);"></span>
            <span class="engine-bar" style="height:8px;background:var(--accent-orange);"></span>
          </div>
        </div>
      </div>
    </div>
  `;
}
