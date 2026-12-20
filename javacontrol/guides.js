async function loadGuides() {
  const list = document.getElementById('guidesList');
  try {
    const guides = await apiFetch('/guides');
    list.innerHTML = guides.map((g) => `
      <div style="border-top:1px solid var(--border); padding:0.9rem 0;">
        <span class="badge badge-verified">${g.category}</span>
        <h3 style="margin:0.35rem 0;">${g.title}</h3>
        <p style="font-size:0.95rem;">${g.content}</p>
      </div>
    `).join('');
  } catch (err) {
    list.innerHTML = `<div class="msg msg-error">${err.message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', loadGuides);