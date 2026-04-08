// ===== PERFORMANCE DEEP-DIVE (ANALYTICS) PAGE =====
import { Chart, registerables } from 'chart.js';
import { players, fatigueData, velocityData, intelligenceTable } from '../data/mockData.js';

Chart.register(...registerables);

let chartInstances = [];

function destroyCharts() {
  chartInstances.forEach(c => c.destroy());
  chartInstances = [];
}

export function renderAnalytics(container) {
  destroyCharts();

  const selectedPlayer = players[0]; // Marcus Vane

  container.innerHTML = `
    <div class="analytics-page">
      <div class="analytics-header animate-in">
        <div>
          <h1 class="analytics-title">PERFORMANCE DEEP-DIVE</h1>
          <p class="analytics-subtitle">Season Final Playoff · North vs South (Q3 Analysis)</p>
        </div>
        <div class="analytics-header-right">
          <span class="badge badge--green">
            <span class="status-dot status-dot--green" style="width:5px;height:5px;margin-right:4px;"></span>
            LIVE TELEMETRY STAGED
          </span>
        </div>
      </div>

      <!-- Top Row: Radar + Fatigue -->
      <div class="analytics-top-row">
        <!-- Radar Chart -->
        <div class="analytics-widget animate-in animate-in-delay-1">
          <h3 class="section-label">PLAYER CAPABILITY MATRIX</h3>
          <div class="widget-subtitle">COMPOSITE ANALYSIS / MULTI-PARAM</div>
          <div class="radar-chart-container">
            <canvas id="radar-chart" width="280" height="280"></canvas>
          </div>
        </div>

        <!-- Fatigue Correlation Engine -->
        <div class="analytics-widget analytics-widget--wide animate-in animate-in-delay-2">
          <div class="widget-header-row">
            <div>
              <h3 class="section-label">FATIGUE CORRELATION ENGINE</h3>
              <div class="widget-subtitle">DUAL-AXIS TEMPORAL ANALYSIS</div>
            </div>
            <div class="fatigue-player-tabs">
              <button class="fatigue-tab active" id="tab-player-1">L. Smith (D1/LD)</button>
              <button class="fatigue-tab" id="tab-player-2">A. Harper (D2/LW)</button>
            </div>
          </div>
          <div class="fatigue-chart-container">
            <canvas id="fatigue-chart" width="460" height="200"></canvas>
          </div>
        </div>
      </div>

      <!-- Middle Row: Heatmaps + Velocity -->
      <div class="analytics-mid-row">
        <div class="analytics-widget animate-in animate-in-delay-3">
          <h3 class="section-label">ZONE POSSESSION STATE</h3>
          <div class="zone-grid" id="zone-possession-grid"></div>
        </div>

        <div class="analytics-widget animate-in animate-in-delay-3">
          <h3 class="section-label">PLAYER MOVEMENT HEATMAP</h3>
          <div class="heatmap-container">
            <canvas id="heatmap-canvas" width="240" height="160"></canvas>
          </div>
        </div>

        <div class="analytics-widget animate-in animate-in-delay-4">
          <h3 class="section-label">VELOCITY SPIKE DETECTION</h3>
          <div class="velocity-chart-container">
            <canvas id="velocity-chart" width="240" height="100"></canvas>
          </div>
          <div class="velocity-stats">
            <div class="velocity-stat">
              <span class="velocity-stat-label">MAX VELOCITY</span>
              <span class="velocity-stat-value">34.2<small>km/h</small></span>
            </div>
            <div class="velocity-stat">
              <span class="velocity-stat-label">AVG BURST</span>
              <span class="velocity-stat-value">4.8<small>s</small></span>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Insight -->
      <div class="analytics-insight animate-in animate-in-delay-4">
        <div class="insight-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        </div>
        <div class="insight-content">
          <span class="insight-label">AI INSIGHT</span>
          <span class="insight-text">Sprint performance degraded 14% after 65th min. Correlation with elevated heart rate suggests dehydration-linked fatigue. Early sub window: 70-75 min.</span>
        </div>
      </div>

      <!-- Player Intelligence Feed -->
      <div class="analytics-table-section animate-in animate-in-delay-5">
        <h3 class="section-label">PLAYER INTELLIGENCE FEED</h3>
        <table class="data-table" id="intelligence-table">
          <thead>
            <tr>
              <th></th>
              <th>PLAYER</th>
              <th>EFFICIENCY</th>
              <th>STAMINA</th>
              <th>SPEED</th>
              <th>DISTANCE</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${intelligenceTable.map((row, i) => `
              <tr>
                <td><div class="table-avatar">${row.name.charAt(0)}</div></td>
                <td style="color:var(--text-primary);font-weight:600;">${row.name}</td>
                <td><span class="badge badge--blue">${row.efficiency}</span></td>
                <td><span class="badge badge--${row.stamina === 'HIGH' ? 'green' : 'yellow'}">${row.stamina}</span></td>
                <td>${row.speed}</td>
                <td>${row.distance}</td>
                <td><a href="#" class="table-link">FULL PROFILE</a></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Render all charts
  requestAnimationFrame(() => {
    renderRadarChart(selectedPlayer);
    renderFatigueChart();
    renderVelocityChart();
    renderZonePossession();
    renderHeatmap();
  });

  // Fatigue tab handlers
  const tab1 = container.querySelector('#tab-player-1');
  const tab2 = container.querySelector('#tab-player-2');
  if (tab1 && tab2) {
    tab1.addEventListener('click', () => {
      tab1.classList.add('active'); tab2.classList.remove('active');
      destroyCharts();
      renderRadarChart(selectedPlayer);
      renderFatigueChart('L. Smith (D1/LD)');
      renderVelocityChart();
    });
    tab2.addEventListener('click', () => {
      tab2.classList.add('active'); tab1.classList.remove('active');
      destroyCharts();
      renderRadarChart(selectedPlayer);
      renderFatigueChart('A. Harper (D2/LW)');
      renderVelocityChart();
    });
  }
}

function renderRadarChart(player) {
  const canvas = document.getElementById('radar-chart');
  if (!canvas) return;

  const chart = new Chart(canvas, {
    type: 'radar',
    data: {
      labels: ['Agility', 'Speed', 'Accuracy', 'Stamina', 'Positioning', 'Passing'],
      datasets: [{
        label: player.name,
        data: [player.agility, player.speed / 35 * 100, player.accuracy, player.stamina, player.positioning, player.passing],
        borderColor: '#adc6ff',
        backgroundColor: 'rgba(173, 198, 255, 0.12)',
        borderWidth: 2,
        pointBackgroundColor: '#adc6ff',
        pointBorderColor: '#adc6ff',
        pointRadius: 3,
        pointHoverRadius: 5
      }, {
        label: 'Team Average',
        data: [82, 78, 80, 85, 83, 81],
        borderColor: 'rgba(255, 182, 147, 0.5)',
        backgroundColor: 'rgba(255, 182, 147, 0.05)',
        borderWidth: 1,
        borderDash: [4, 4],
        pointBackgroundColor: 'rgba(255, 182, 147, 0.5)',
        pointRadius: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: { display: false, stepSize: 25 },
          grid: { color: 'rgba(66, 70, 86, 0.3)' },
          angleLines: { color: 'rgba(66, 70, 86, 0.2)' },
          pointLabels: {
            color: '#9aa0a6',
            font: { family: 'Manrope', size: 10 }
          }
        }
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
  chartInstances.push(chart);
}

function renderFatigueChart(playerKey = 'L. Smith (D1/LD)') {
  const canvas = document.getElementById('fatigue-chart');
  if (!canvas) return;

  const pData = fatigueData.players[playerKey] || fatigueData.players['L. Smith (D1/LD)'];

  const chart = new Chart(canvas, {
    type: 'line',
    data: {
      labels: fatigueData.labels,
      datasets: [{
        label: 'Fatigue Index',
        data: pData.fatigue,
        borderColor: '#00dbe9',
        backgroundColor: 'rgba(0, 219, 233, 0.08)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
        pointBackgroundColor: '#00dbe9',
        yAxisID: 'y'
      }, {
        label: 'Heart Rate',
        data: pData.heartRate,
        borderColor: '#ffb693',
        backgroundColor: 'rgba(255, 182, 147, 0.05)',
        fill: false,
        tension: 0.4,
        borderWidth: 2,
        borderDash: [6, 3],
        pointRadius: 3,
        pointBackgroundColor: '#ffb693',
        yAxisID: 'y1'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: {
          grid: { color: 'rgba(66, 70, 86, 0.15)' },
          ticks: { color: '#5f6368', font: { family: 'Manrope', size: 10 } }
        },
        y: {
          position: 'left',
          grid: { color: 'rgba(66, 70, 86, 0.15)' },
          ticks: { color: '#00dbe9', font: { family: 'Manrope', size: 10 } },
          title: { display: true, text: 'Fatigue %', color: '#00dbe9', font: { family: 'Manrope', size: 10 } }
        },
        y1: {
          position: 'right',
          grid: { drawOnChartArea: false },
          ticks: { color: '#ffb693', font: { family: 'Manrope', size: 10 } },
          title: { display: true, text: 'BPM', color: '#ffb693', font: { family: 'Manrope', size: 10 } }
        }
      },
      plugins: {
        legend: {
          labels: { color: '#9aa0a6', font: { family: 'Manrope', size: 10 }, usePointStyle: true, pointStyle: 'circle' }
        }
      }
    }
  });
  chartInstances.push(chart);
}

function renderVelocityChart() {
  const canvas = document.getElementById('velocity-chart');
  if (!canvas) return;

  const chart = new Chart(canvas, {
    type: 'line',
    data: {
      labels: velocityData.labels,
      datasets: [{
        data: velocityData.values,
        borderColor: '#adc6ff',
        backgroundColor: 'rgba(173, 198, 255, 0.08)',
        fill: true,
        tension: 0.3,
        borderWidth: 1.5,
        pointRadius: 0,
        pointHoverRadius: 3
      }, {
        data: Array(20).fill(30),
        borderColor: 'rgba(255, 107, 107, 0.4)',
        borderWidth: 1,
        borderDash: [4, 4],
        pointRadius: 0,
        fill: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { display: false },
        y: {
          display: false,
          min: 0,
          max: 45
        }
      },
      plugins: { legend: { display: false } }
    }
  });
  chartInstances.push(chart);
}

function renderZonePossession() {
  const grid = document.getElementById('zone-possession-grid');
  if (!grid) return;

  const zones = [
    [45, 62, 38, 55],
    [72, 48, 58, 41],
    [35, 68, 52, 60]
  ];

  const cells = [];
  zones.forEach(row => {
    row.forEach(val => {
      const intensity = val / 100;
      const color = val > 60 
        ? `rgba(0, 219, 233, ${intensity * 0.5})` 
        : val > 45 
          ? `rgba(173, 198, 255, ${intensity * 0.4})` 
          : `rgba(66, 70, 86, ${intensity * 0.5})`;
      cells.push(`<div class="zone-cell" style="background:${color};" title="${val}%">
        <span class="zone-value">${val}%</span>
      </div>`);
    });
  });

  grid.innerHTML = cells.join('');
}

function renderHeatmap() {
  const canvas = document.getElementById('heatmap-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  // Pitch background
  ctx.fillStyle = '#1a2a1a';
  ctx.fillRect(0, 0, w, h);

  // Pitch outline
  ctx.strokeStyle = 'rgba(150, 220, 150, 0.2)';
  ctx.lineWidth = 1;
  ctx.strokeRect(10, 8, w - 20, h - 16);
  ctx.beginPath(); ctx.moveTo(w / 2, 8); ctx.lineTo(w / 2, h - 8); ctx.stroke();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, 20, 0, Math.PI * 2); ctx.stroke();

  // Heatmap blobs
  const points = [
    { x: 0.35, y: 0.5, r: 50, intensity: 0.3 },
    { x: 0.55, y: 0.4, r: 40, intensity: 0.25 },
    { x: 0.45, y: 0.6, r: 35, intensity: 0.2 },
    { x: 0.25, y: 0.35, r: 30, intensity: 0.15 },
    { x: 0.6, y: 0.7, r: 25, intensity: 0.15 },
    { x: 0.7, y: 0.3, r: 20, intensity: 0.1 }
  ];

  points.forEach(p => {
    const grad = ctx.createRadialGradient(
      p.x * w, p.y * h, 0,
      p.x * w, p.y * h, p.r
    );
    grad.addColorStop(0, `rgba(0, 219, 233, ${p.intensity})`);
    grad.addColorStop(0.5, `rgba(173, 198, 255, ${p.intensity * 0.5})`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  });
}
