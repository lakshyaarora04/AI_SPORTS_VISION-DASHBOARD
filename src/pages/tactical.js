// ===== TACTICAL BOARD PAGE =====
import { savedPlays, formations, telemetry } from '../data/mockData.js';

export function renderTactical(container) {
  container.innerHTML = `
    <div class="tactical-layout">
      <!-- Main Content Area -->
      <div class="tactical-main">
        <!-- Toolbar -->
        <div class="tactical-toolbar animate-in">
          <div class="toolbar-left">
            <button class="btn btn--ghost toolbar-btn active" id="btn-draw-mode">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>
              DRAW MODE
            </button>
            <div class="toolbar-toggle">
              <span class="status-dot status-dot--green" style="width:6px;height:6px;"></span>
              OVERLAYS: ON
            </div>
          </div>
          <div class="toolbar-right">
            <button class="btn btn--ghost toolbar-btn" id="btn-undo" title="Undo">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
            </button>
            <button class="btn btn--ghost toolbar-btn" id="btn-redo" title="Redo">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
            </button>
            <button class="btn btn--primary" id="btn-save-frame-tac">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/></svg>
              SAVE FRAME
            </button>
          </div>
        </div>

        <!-- Pitch Board -->
        <div class="tactical-pitch-container animate-in animate-in-delay-1">
          <canvas id="tactical-pitch-canvas" width="580" height="400"></canvas>
        </div>

        <!-- AI Tactical Prediction -->
        <div class="tactical-prediction card card--glass animate-in animate-in-delay-3">
          <div class="prediction-header">
            <span class="status-dot status-dot--green" style="width:6px;height:6px;"></span>
            AI TACTICAL PREDICTION
          </div>
          <p class="prediction-text">
            High probability (84%) of breakthrough in the left corridor via quick one-two between M1 and F1. Recommended: maintain velocity above 22 km/h.
          </p>
        </div>

        <!-- Video Scrubber -->
        <div class="video-scrubber-bar animate-in animate-in-delay-4">
          <button class="scrub-play-btn" id="btn-play-tac">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </button>
          <div class="scrub-track-wrapper">
            <div class="scrub-track">
              <div class="scrub-filled" style="width:45%"></div>
              <div class="scrub-head" style="left:45%"></div>
            </div>
            <div class="scrub-times">
              <span>00:42:18</span>
              <span>01:30:00</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Sidebar -->
      <div class="tactical-sidebar">
        <!-- Saved Plays -->
        <div class="tac-sidebar-section animate-in animate-in-delay-2">
          <div class="tac-section-header">
            <h3 class="section-label" style="margin-bottom:0;">SAVED PLAYS</h3>
            <button class="btn btn--ghost" style="padding:2px 6px;" id="btn-add-play">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2"/></svg>
            </button>
          </div>
          <div class="saved-plays-list">
            ${savedPlays.map((play, i) => `
              <div class="saved-play-card ${i === 0 ? 'saved-play-card--active' : ''}" id="play-${play.id}">
                <div class="play-name">${play.name}</div>
                <div class="play-meta">${play.created}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Active Formation -->
        <div class="tac-sidebar-section animate-in animate-in-delay-3">
          <h3 class="section-label">ACTIVE FORMATION</h3>
          <div class="formation-grid">
            ${formations.map((f, i) => `
              <button class="formation-btn ${i === 0 ? 'formation-btn--active' : ''}" id="formation-${i}">
                ${f}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Real-Time Telemetry -->
        <div class="tac-sidebar-section animate-in animate-in-delay-4">
          <h3 class="section-label">REAL-TIME TELEMETRY</h3>
          <div class="telemetry-list">
            <div class="telemetry-item">
              <span class="telemetry-dot" style="background:var(--accent-blue);"></span>
              <span class="telemetry-label">Team Possession</span>
              <span class="telemetry-value">${telemetry.possession}%</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-dot" style="background:var(--accent-orange);"></span>
              <span class="telemetry-label">Expected Goals (xG)</span>
              <span class="telemetry-value">${telemetry.xg}</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-dot" style="background:var(--accent-cyan);"></span>
              <span class="telemetry-label">Avg. Pass Velocity</span>
              <span class="telemetry-value">${telemetry.avgPassVelocity} <small>m/s</small></span>
            </div>
          </div>
        </div>

        <!-- Strategic Advice -->
        <div class="tac-sidebar-section strategic-advice animate-in animate-in-delay-5">
          <div class="advice-header">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            STRATEGIC ADVICE
          </div>
          <p class="advice-text">
            "Tighten defensive gap between D1 and D2 to prevent over-the-top balls during transition."
          </p>
        </div>
      </div>
    </div>
  `;

  // Render tactical pitch
  requestAnimationFrame(() => renderTacticalPitch());

  // Formation button handlers
  container.querySelectorAll('.formation-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.formation-btn').forEach(b => b.classList.remove('formation-btn--active'));
      btn.classList.add('formation-btn--active');
    });
  });

  // Saved play click handlers
  container.querySelectorAll('.saved-play-card').forEach(card => {
    card.addEventListener('click', () => {
      container.querySelectorAll('.saved-play-card').forEach(c => c.classList.remove('saved-play-card--active'));
      card.classList.add('saved-play-card--active');
    });
  });
}

function renderTacticalPitch() {
  const canvas = document.getElementById('tactical-pitch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Dark chalkboard background
  ctx.fillStyle = '#1a1e28';
  ctx.fillRect(0, 0, w, h);

  // Subtle noise texture
  for (let i = 0; i < 800; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.015})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Pitch lines
  const pad = 30;
  ctx.strokeStyle = 'rgba(173, 198, 255, 0.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(pad, pad, w - 2 * pad, h - 2 * pad);

  // Center line
  ctx.beginPath(); ctx.moveTo(w / 2, pad); ctx.lineTo(w / 2, h - pad); ctx.stroke();

  // Center circle
  ctx.beginPath(); ctx.arc(w / 2, h / 2, 45, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(173, 198, 255, 0.3)'; ctx.fill();

  // Penalty boxes
  ctx.strokeRect(pad, h / 2 - 70, 75, 140);
  ctx.strokeRect(w - pad - 75, h / 2 - 70, 75, 140);

  // Goal areas
  ctx.strokeRect(pad, h / 2 - 30, 30, 60);
  ctx.strokeRect(w - pad - 30, h / 2 - 30, 30, 60);

  // Corner arcs
  const corners = [[pad, pad], [w - pad, pad], [pad, h - pad], [w - pad, h - pad]];
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Team players (blue, glowing)
  const teamPositions = [
    { x: 0.12, y: 0.5, label: 'GK', size: 14 },
    { x: 0.25, y: 0.2, label: 'D1', size: 12 },
    { x: 0.25, y: 0.5, label: 'D2', size: 12 },
    { x: 0.25, y: 0.8, label: 'D3', size: 12 },
    { x: 0.42, y: 0.3, label: 'M1', size: 12 },
    { x: 0.45, y: 0.55, label: 'M2', size: 12 },
    { x: 0.42, y: 0.75, label: 'M3', size: 12 },
    { x: 0.62, y: 0.25, label: 'F1', size: 12 },
    { x: 0.65, y: 0.5, label: 'P7', size: 14 },
    { x: 0.62, y: 0.75, label: 'F3', size: 12 }
  ];

  teamPositions.forEach(p => {
    const px = pad + p.x * (w - 2 * pad);
    const py = pad + p.y * (h - 2 * pad);
    
    // Outer glow
    const glow = ctx.createRadialGradient(px, py, 0, px, py, 22);
    glow.addColorStop(0, 'rgba(173, 198, 255, 0.2)');
    glow.addColorStop(1, 'rgba(173, 198, 255, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(px, py, 22, 0, Math.PI * 2); ctx.fill();

    // Player circle
    ctx.beginPath(); ctx.arc(px, py, p.size / 2 + 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(173, 198, 255, 0.9)';
    ctx.fill();

    // Label
    ctx.fillStyle = '#111318';
    ctx.font = `bold 8px Manrope, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.label, px, py);

    // Name below for key players
    if (p.label === 'P7') {
      ctx.fillStyle = 'rgba(173, 198, 255, 0.7)';
      ctx.font = '9px Manrope, sans-serif';
      ctx.fillText('J. BELLINGHAM', px, py + 18);
    }
  });

  // Opponent players (orange)
  const oppPositions = [
    { x: 0.88, y: 0.5 },
    { x: 0.75, y: 0.25, label: 'D1' },
    { x: 0.75, y: 0.75 },
    { x: 0.6, y: 0.4 },
    { x: 0.58, y: 0.65 }
  ];

  oppPositions.forEach(p => {
    const px = pad + p.x * (w - 2 * pad);
    const py = pad + p.y * (h - 2 * pad);
    
    const glow = ctx.createRadialGradient(px, py, 0, px, py, 18);
    glow.addColorStop(0, 'rgba(255, 107, 107, 0.2)');
    glow.addColorStop(1, 'rgba(255, 107, 107, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(px, py, 18, 0, Math.PI * 2); ctx.fill();

    ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 107, 107, 0.9)';
    ctx.fill();

    if (p.label) {
      ctx.fillStyle = '#111318';
      ctx.font = 'bold 7px Manrope, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.label, px, py);
    }
  });

  // Ball
  const bx = pad + 0.55 * (w - 2 * pad);
  const by = pad + 0.42 * (h - 2 * pad);
  ctx.beginPath(); ctx.arc(bx, by, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fill();

  // Movement arrows (tactical lines)
  drawArrow(ctx, pad + 0.42 * (w - 2 * pad), pad + 0.3 * (h - 2 * pad), pad + 0.55 * (w - 2 * pad), pad + 0.25 * (h - 2 * pad), 'rgba(0, 219, 233, 0.5)');
  drawArrow(ctx, pad + 0.45 * (w - 2 * pad), pad + 0.55 * (h - 2 * pad), pad + 0.58 * (w - 2 * pad), pad + 0.45 * (h - 2 * pad), 'rgba(0, 219, 233, 0.5)');

  // Zone marker
  ctx.setLineDash([6, 4]);
  ctx.strokeStyle = 'rgba(255, 224, 102, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(pad + 0.55 * (w - 2 * pad), pad + 0.35 * (h - 2 * pad), 60, 40, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = 'rgba(255, 224, 102, 0.5)';
  ctx.font = '9px Manrope, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ZONE MARKER', pad + 0.55 * (w - 2 * pad), pad + 0.35 * (h - 2 * pad) - 45);

  // "X. ARMOR" label near opponent
  ctx.fillStyle = 'rgba(255, 182, 147, 0.7)';
  ctx.font = '9px Manrope, sans-serif';
  ctx.fillText('X. ARMOR', pad + 0.6 * (w - 2 * pad), pad + 0.4 * (h - 2 * pad) + 18);
}

function drawArrow(ctx, fromX, fromY, toX, toY, color) {
  const headLen = 8;
  const angle = Math.atan2(toY - fromY, toX - fromX);

  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}
