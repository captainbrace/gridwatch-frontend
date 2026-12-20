function renderNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const user = getCurrentUser();
  const isAuthPage = window.location.pathname.endsWith('/login.html') ||
    window.location.pathname === 'login.html';

  const primaryLinks = isAuthPage
    ? ''
    : `
      <a href="index.html">Outage Feed</a>
      <a href="guides.html">Planner & Guides</a>
    `;

  nav.innerHTML = `
    <a class="brand" href="${isAuthPage ? 'login.html' : 'index.html'}">⚡ GridWatch GH</a>
    <div class="nav-links">
      ${primaryLinks}
      ${user && !isAuthPage ? `<a href="profile.html">Profile</a>` : ''}
      ${user && user.role === 'admin' && !isAuthPage ? `<a href="admin.html">Admin</a>` : ''}
      ${user
        ? `<button class="btn btn-secondary btn-sm" id="logoutBtn">Logout (${user.full_name.split(' ')[0]})</button>`
        : (isAuthPage ? '' : `<a class="btn btn-sm" href="login.html">Sign In</a>`)}
    </div>
  `;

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