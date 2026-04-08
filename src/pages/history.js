// ===== MATCH HISTORY PAGE =====
import { matches, timelineEntries } from '../data/mockData.js';

export function renderHistory(container) {
  container.innerHTML = `
    <div class="history-page">
      <div class="history-header animate-in">
        <div>
          <h1 class="history-title">Match History</h1>
          <p class="history-subtitle">Review past performance metrics, tactical execution, and AI-generated highlights from the 2024 season archive.</p>
        </div>
        <div class="history-filter">
          <span class="filter-label">FILTER BY</span>
          <button class="btn btn--ghost" id="filter-competition">
            All Competitions
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </div>
      </div>

      <!-- Featured Match Cards -->
      <div class="match-cards-grid animate-in animate-in-delay-1">
        ${matches.slice(0, 2).map((match, i) => `
          <div class="match-card ${i === 0 ? 'match-card--featured' : ''}">
            <div class="match-card-meta">
              <span>${match.date} • ${match.venue}</span>
              ${match.fullAnalysis ? '<span class="badge badge--orange">FULL ANALYSIS AVAILABLE</span>' : ''}
            </div>
            <div class="match-card-title">${match.competition}</div>
            
            <div class="match-scoreboard">
              <div class="team-badge">
                <div class="team-logo">${match.home.logo}</div>
              </div>
              <div class="score-block">
                <span class="score-num score-num--home">${match.scoreHome}</span>
                <span class="score-vs">VS</span>
                <span class="score-num score-num--away">${match.scoreAway}</span>
              </div>
              <div class="team-badge">
                <div class="team-logo">${match.away.logo}</div>
              </div>
            </div>

            <div class="match-result-badge badge badge--${match.result === 'VICTORY' ? 'green' : 'yellow'}">${match.result}</div>

            <div class="match-teams-row">
              <span class="team-name">${match.home.name}</span>
              <span class="team-name">${match.away.name}</span>
            </div>

            <div class="match-stats-row">
              <div class="match-stat">
                <div class="match-stat-label">POSSESSION</div>
                <div class="match-stat-value">${match.possession}%</div>
              </div>
              <div class="match-stat">
                <div class="match-stat-label">PASS ACCURACY</div>
                <div class="match-stat-value">${match.passAccuracy}%</div>
              </div>
              <div class="match-stat">
                <div class="match-stat-label">XG METRIC</div>
                <div class="match-stat-value">${match.xg}</div>
              </div>
            </div>

            <div class="match-actions">
              <button class="btn btn--ghost" id="btn-replay-${match.id}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                VIEW REPLAY
              </button>
              <button class="btn btn--ghost" id="btn-report-${match.id}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                FULL REPORT
              </button>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Season Timeline -->
      <div class="season-timeline animate-in animate-in-delay-3">
        <div class="timeline-header">
          <h2 class="timeline-title">Season Timeline</h2>
          <div class="timeline-months">
            <button class="timeline-month active" id="month-oct">October 2024</button>
            <button class="timeline-month" id="month-sep">September 2024</button>
            <button class="timeline-month" id="month-aug">August 2024</button>
          </div>
        </div>

        <div class="timeline-list">
          ${timelineEntries.map((entry, i) => `
            <div class="timeline-entry animate-in" style="animation-delay:${i * 100 + 400}ms">
              <div class="timeline-date">
                <span class="timeline-date-main">${entry.date}</span>
                <span class="timeline-date-day">${entry.day}</span>
              </div>
              <div class="timeline-node"></div>
              <div class="timeline-content">
                <div class="timeline-entry-row">
                  <div class="timeline-teams">
                    <div class="timeline-team-logos">
                      <span class="mini-logo">⚡</span>
                      <span class="mini-logo">🛡️</span>
                    </div>
                    <div>
                      <div class="timeline-match-title">${entry.title}</div>
                      <div class="timeline-match-sub">${entry.sub}</div>
                    </div>
                  </div>
                  ${entry.hasInsights ? '<a href="#" class="insights-link">INSIGHTS <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></a>' : ''}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
