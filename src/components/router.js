// ===== HASH-BASED SPA ROUTER =====

const routes = {};
let currentRoute = null;

export function registerRoute(path, renderFn) {
  routes[path] = renderFn;
}

export function navigate(path) {
  window.location.hash = path;
}

export function getCurrentRoute() {
  return currentRoute;
}

export function initRouter(container) {
  function handleRoute() {
    const hash = window.location.hash.slice(1) || '/';
    const renderFn = routes[hash];
    
    if (renderFn) {
      // Fade-out effect
      container.style.opacity = '0';
      container.style.transform = 'translateY(6px)';
      
      setTimeout(() => {
        currentRoute = hash;
        container.innerHTML = '';
        renderFn(container);
        
        // Fade-in effect
        requestAnimationFrame(() => {
          container.style.transition = 'opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
          container.style.opacity = '1';
          container.style.transform = 'translateY(0)';
        });

        // Update active nav state
        document.querySelectorAll('.nav-item').forEach(item => {
          item.classList.toggle('active', item.dataset.route === hash);
        });

        // Update header title based on route
        const headerTitle = document.querySelector('.header-title');
        if (headerTitle) {
          const titles = {
            '/': 'AI SPORTS VISION: REAL-TIME PLAYER AND BALL TRACKING PANEL',
            '/analytics': 'PERFORMANCE ANALYTICS: DEEP-DIVE TELEMETRY ENGINE',
            '/rosters': 'AI SPORTS VISION: REAL-TIME PLAYER AND BALL TRACKING PANEL',
            '/tactical': 'AI SPORTS VISION: REAL-TIME PLAYER AND BALL TRACKING PANEL',
            '/history': 'AI SPORTS VISION: REAL-TIME PLAYER AND BALL TRACKING PANEL'
          };
          headerTitle.textContent = titles[hash] || titles['/'];
        }
      }, 150);
    }
  }

  window.addEventListener('hashchange', handleRoute);
  // Initial route
  handleRoute();
}
