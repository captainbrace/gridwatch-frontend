function renderNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const isLoginPage = window.location.pathname.toLowerCase().endsWith('login.html');

  // Login page: only show the logo and brand name
  if (isLoginPage) {
    nav.innerHTML = `<a href="index.html" class="brand">⚡ GridWatch GH</a>`;
    return;
  }

  const user = getCurrentUser();
  nav.innerHTML = `
    <a href="index.html" class="brand">⚡ GridWatch GH</a>
    <button type="button" class="burger-btn" id="burgerBtn" aria-label="Toggle menu" aria-expanded="false">☰</button>
    <nav class="nav-links" id="navLinks">
      <a href="index.html">Outage Feed</a>
      <a href="area-summary.html">Area Summary</a>
      <a href="guides.html">Planner & Guides</a>
      ${user ? `
        <a href="profile.html">Profile (${user.full_name.split(' ')[0]})</a>
        ${user.role === 'admin' ? '<a href="admin.html">Admin</a>' : ''}
        <button type="button" class="btn btn-secondary btn-sm" id="logoutBtn">Logout</button>
      ` : `
        <a href="login.html" class="btn btn-sm">Sign In</a>
      `}
    </nav>
  `;

  const burgerBtn = document.getElementById('burgerBtn');
  const navLinks = document.getElementById('navLinks');
  if (burgerBtn && navLinks) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      burgerBtn.setAttribute('aria-expanded', isOpen);
      burgerBtn.textContent = isOpen ? '✕' : '☰';
    });
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('gw_token');
      localStorage.removeItem('gw_user');
      window.location.href = 'login.html';
    });
  }
}

document.addEventListener('DOMContentLoaded', renderNavbar);