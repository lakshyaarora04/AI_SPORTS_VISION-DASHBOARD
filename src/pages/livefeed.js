// ===== LIVE FEED PAGE =====
import { events, telemetry, players } from '../data/mockData.js';

export function renderLiveFeed(container) {
  container.innerHTML = `
    <div class="livefeed-layout">
      <!-- Left Column: Video Panels -->
      <div class="livefeed-left">
        <div class="video-panel animate-in">
          <div class="video-panel-label">RAW INPUT</div>
          <div class="video-viewport" id="raw-video-viewport">
            <div class="video-field">
              <div class="video-field-grass"></div>
              <!-- Simulated players on field -->
              <div class="field-player fp-1" style="left:30%;top:35%;">
                <div class="fp-marker fp-team">P2</div>
                <div class="fp-trail"></div>
              </div>
              <div class="field-player fp-2" style="left:55%;top:50%;">
                <div class="fp-marker fp-team">P7</div>
                <div class="fp-velocity">14.3 km/h</div>
              </div>
              <div class="field-player fp-3" style="left:70%;top:30%;">
                <div class="fp-marker fp-opponent">D1</div>
              </div>
              <div class="field-player fp-4" style="left:45%;top:70%;">
                <div class="fp-marker fp-team">M4</div>
              </div>
              <div class="field-player fp-5" style="left:80%;top:55%;">
                <div class="fp-marker fp-opponent">D3</div>
              </div>
              <div class="field-ball" style="left:52%;top:48%;">
                <div class="ball-dot"></div>
              </div>
              <!-- AI Overlay boxes -->
              <div class="ai-box" style="left:26%;top:28%;width:60px;height:80px;"></div>
              <div class="ai-box ai-box--orange" style="left:66%;top:23%;width:55px;height:75px;"></div>
              <div class="ai-label" style="left:5%;top:5%;">AI OVERLAY</div>
              <div class="ai-label" style="right:5%;bottom:8%;color:var(--accent-orange);">P7 VELOCITY<br><span style="font-size:14px;font-weight:700;">14.3 km/h</span></div>
            </div>
            <!-- Pose skeleton overlay -->
            <svg class="pose-overlay" viewBox="0 0 300 200" preserveAspectRatio="none">
              <line x1="150" y1="60" x2="150" y2="100" stroke="var(--accent-cyan)" stroke-width="1.5" opacity="0.6"/>
              <line x1="150" y1="70" x2="130" y2="95" stroke="var(--accent-cyan)" stroke-width="1.5" opacity="0.6"/>
              <line x1="150" y1="70" x2="170" y2="95" stroke="var(--accent-cyan)" stroke-width="1.5" opacity="0.6"/>
              <line x1="150" y1="100" x2="135" y2="135" stroke="var(--accent-cyan)" stroke-width="1.5" opacity="0.6"/>
              <line x1="150" y1="100" x2="165" y2="135" stroke="var(--accent-cyan)" stroke-width="1.5" opacity="0.6"/>
              <circle cx="150" cy="55" r="8" fill="none" stroke="var(--accent-cyan)" stroke-width="1.5" opacity="0.6"/>
            </svg>
          </div>
        </div>

        <div class="video-panel animate-in animate-in-delay-1">
          <div class="video-panel-label">AI OVERLAY</div>
          <div class="video-viewport video-viewport--overlay" id="ai-overlay-viewport">
            <div class="overlay-skeleton">
              <svg class="skeleton-svg" viewBox="0 0 200 260" preserveAspectRatio="xMidYMid meet">
                <!-- Head -->
                <circle cx="100" cy="30" r="14" fill="none" stroke="var(--accent-green)" stroke-width="2"/>
                <!-- Torso -->
                <line x1="100" y1="44" x2="100" y2="120" stroke="var(--accent-green)" stroke-width="2"/>
                <!-- Arms -->
                <line x1="100" y1="60" x2="65" y2="100" stroke="var(--accent-cyan)" stroke-width="2"/>
                <line x1="65" y1="100" x2="50" y2="85" stroke="var(--accent-cyan)" stroke-width="2"/>
                <line x1="100" y1="60" x2="135" y2="95" stroke="var(--accent-cyan)" stroke-width="2"/>
                <line x1="135" y1="95" x2="155" y2="110" stroke="var(--accent-cyan)" stroke-width="2"/>
                <!-- Legs -->
                <line x1="100" y1="120" x2="75" y2="180" stroke="var(--accent-orange)" stroke-width="2"/>
                <line x1="75" y1="180" x2="70" y2="220" stroke="var(--accent-orange)" stroke-width="2"/>
                <line x1="100" y1="120" x2="130" y2="175" stroke="var(--accent-orange)" stroke-width="2"/>
                <line x1="130" y1="175" x2="145" y2="215" stroke="var(--accent-orange)" stroke-width="2"/>
                <!-- Joints -->
                <circle cx="65" cy="100" r="4" fill="var(--accent-cyan)"/>
                <circle cx="135" cy="95" r="4" fill="var(--accent-cyan)"/>
                <circle cx="75" cy="180" r="4" fill="var(--accent-orange)"/>
                <circle cx="130" cy="175" r="4" fill="var(--accent-orange)"/>
                <!-- Angle arc -->
                <path d="M 100 120 Q 88 150 75 180" fill="none" stroke="var(--accent-yellow)" stroke-width="1" stroke-dasharray="4 2"/>
                <text x="82" y="155" fill="var(--accent-yellow)" font-size="10" font-family="var(--font-body)">θ=142°</text>
              </svg>
              <div class="skeleton-label">P7: MARCUS V.</div>
              <div class="skeleton-tag badge badge--red">FULL MOTION</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Center Column: Bird's Eye View -->
      <div class="livefeed-center">
        <div class="birdseye-panel animate-in animate-in-delay-2">
          <div class="birdseye-header">
            <h3 class="birdseye-title">BIRD'S-EYE VIEW</h3>
            <div class="badge badge--cyan">HEATMAP ALPHA: 65%</div>
          </div>
          <div class="birdseye-subtitle">REAL-TIME HOMOGRAPHY MAPPING</div>
          <div class="pitch-container" id="pitch-birdseye">
            <canvas id="pitch-canvas" width="420" height="280"></canvas>
            <!-- Player dots rendered via canvas -->
          </div>
        </div>

        <!-- Video Scrubber -->
        <div class="video-scrubber-bar animate-in animate-in-delay-3">
          <button class="scrub-play-btn" id="btn-play">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </button>
          <div class="scrub-track-wrapper">
            <div class="scrub-track">
              <div class="scrub-filled" style="width:35%"></div>
              <div class="scrub-head" style="left:35%"></div>
            </div>
            <div class="scrub-times">
              <span>00:42:18</span>
              <span>01:30:00</span>
            </div>
          </div>
          <button class="scrub-save-btn btn btn--primary" id="btn-save-frame">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
          </button>
        </div>
      </div>

      <!-- Right Column: Performance + Events -->
      <div class="livefeed-right">
        <div class="perf-section animate-in animate-in-delay-2">
          <h3 class="section-label">Performance Indicators</h3>
          
          <div class="perf-metric-large">
            <div class="perf-metric-header">
              <span class="metric-label">Distance Covered (KM)</span>
              <div class="metric-sparkline" id="spark-distance"></div>
            </div>
            <div class="metric-value" style="font-size:2.4rem;color:var(--text-primary);">
              ${telemetry.distanceCovered}<span class="metric-unit">km</span>
            </div>
            <div class="metric-range">
              <span>0.0</span>
              <span style="color:var(--accent-blue);">AVG: 7.2</span>
              <span>TARGET: 10.0</span>
            </div>
          </div>

          <div class="perf-metric-large" style="margin-top:var(--space-lg);">
            <div class="perf-metric-header">
              <span class="metric-label">MaxSprint Speed</span>
            </div>
            <div class="metric-value" style="font-size:2.4rem;color:var(--text-primary);">
              ${telemetry.maxSprint}<span class="metric-unit">km/h</span>
            </div>
          </div>

          <div class="perf-badges-row">
            <div class="perf-badge perf-badge--good">
              <div class="perf-badge-label">PASS<br>ACCURACY</div>
              <div class="perf-badge-value" style="color:var(--accent-green);">${telemetry.passAccuracy}%</div>
            </div>
            <div class="perf-badge perf-badge--critical">
              <div class="perf-badge-label">FATIGUE<br>LEVEL</div>
              <div class="perf-badge-value" style="color:var(--accent-red);">${telemetry.fatigueLevel}</div>
            </div>
          </div>
        </div>

        <div class="tonal-divider"></div>

        <div class="events-section animate-in animate-in-delay-4">
          <h3 class="section-label">Automated Event Log</h3>
          <div class="event-list" id="event-list">
            ${events.map((evt, i) => `
              <div class="event-item event-item--${evt.severity}" style="animation-delay:${i * 100 + 400}ms">
                <div class="event-time">${evt.time}</div>
                <div class="event-dot event-dot--${evt.type}"></div>
                <div class="event-content">
                  <div class="event-title">${evt.title}</div>
                  <div class="event-detail">${evt.detail}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  // Render the pitch canvas
  requestAnimationFrame(() => renderPitchCanvas());
}

function renderPitchCanvas() {
  const canvas = document.getElementById('pitch-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Clear
  ctx.clearRect(0, 0, w, h);

  // Pitch background
  ctx.fillStyle = '#1a2a1a';
  ctx.fillRect(0, 0, w, h);

  // Grid lines
  ctx.strokeStyle = 'rgba(100, 200, 100, 0.12)';
  ctx.lineWidth = 0.5;
  for (let x = 0; x <= w; x += 30) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y <= h; y += 30) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // Pitch outline
  ctx.strokeStyle = 'rgba(150, 220, 150, 0.3)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 15, w - 40, h - 30);

  // Center line
  ctx.beginPath(); ctx.moveTo(w / 2, 15); ctx.lineTo(w / 2, h - 15); ctx.stroke();

  // Center circle
  ctx.beginPath(); ctx.arc(w / 2, h / 2, 35, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(150, 220, 150, 0.5)'; ctx.fill();

  // Penalty boxes
  ctx.strokeRect(20, h / 2 - 55, 60, 110);
  ctx.strokeRect(w - 80, h / 2 - 55, 60, 110);

  // Goal areas
  ctx.strokeRect(20, h / 2 - 25, 25, 50);
  ctx.strokeRect(w - 45, h / 2 - 25, 25, 50);

  // Heatmap overlay (simulated)
  const heatGrad = ctx.createRadialGradient(w * 0.55, h * 0.45, 5, w * 0.55, h * 0.45, 80);
  heatGrad.addColorStop(0, 'rgba(0, 219, 233, 0.15)');
  heatGrad.addColorStop(0.5, 'rgba(0, 219, 233, 0.05)');
  heatGrad.addColorStop(1, 'rgba(0, 219, 233, 0)');
  ctx.fillStyle = heatGrad;
  ctx.fillRect(0, 0, w, h);

  const heatGrad2 = ctx.createRadialGradient(w * 0.35, h * 0.55, 5, w * 0.35, h * 0.55, 60);
  heatGrad2.addColorStop(0, 'rgba(173, 198, 255, 0.12)');
  heatGrad2.addColorStop(1, 'rgba(173, 198, 255, 0)');
  ctx.fillStyle = heatGrad2;
  ctx.fillRect(0, 0, w, h);

  // Team players (blue dots)
  const teamPlayers = [
    { x: 0.15, y: 0.5, label: 'GK' },
    { x: 0.28, y: 0.25, label: 'D1' },
    { x: 0.28, y: 0.75, label: 'D2' },
    { x: 0.32, y: 0.5, label: 'D3' },
    { x: 0.48, y: 0.35, label: 'M1' },
    { x: 0.48, y: 0.65, label: 'M2' },
    { x: 0.55, y: 0.5, label: 'M3' },
    { x: 0.7, y: 0.3, label: 'F1' },
    { x: 0.72, y: 0.55, label: 'P7' },
    { x: 0.68, y: 0.75, label: 'F3' }
  ];

  teamPlayers.forEach(p => {
    const px = p.x * w;
    const py = p.y * h;
    // Glow
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(173, 198, 255, 0.15)';
    ctx.fill();
    // Dot
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#adc6ff';
    ctx.fill();
    // Label
    ctx.fillStyle = 'rgba(173, 198, 255, 0.8)';
    ctx.font = '8px Manrope';
    ctx.textAlign = 'center';
    ctx.fillText(p.label, px, py - 10);
  });

  // Opponent players (orange)
  const oppPlayers = [
    { x: 0.85, y: 0.5 },
    { x: 0.72, y: 0.2 },
    { x: 0.72, y: 0.8 },
    { x: 0.6, y: 0.4 },
    { x: 0.58, y: 0.7 }
  ];

  oppPlayers.forEach(p => {
    const px = p.x * w;
    const py = p.y * h;
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 182, 147, 0.12)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffb693';
    ctx.fill();
  });

  // Ball
  const bx = 0.56 * w;
  const by = 0.48 * h;
  ctx.beginPath();
  ctx.arc(bx, by, 8, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(bx, by, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Movement trail for P7
  ctx.beginPath();
  ctx.moveTo(0.65 * w, 0.6 * h);
  ctx.quadraticCurveTo(0.68 * w, 0.58 * h, 0.72 * w, 0.55 * h);
  ctx.strokeStyle = 'rgba(173, 198, 255, 0.3)';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.stroke();
  ctx.setLineDash([]);
}
