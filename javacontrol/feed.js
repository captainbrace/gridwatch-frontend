function badgeClass(status) {
  if (status === 'Active Outage') return 'badge-active';
  if (status === 'Low Voltage') return 'badge-low';
  return 'badge-restored';
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

async function loadOutages() {
  const list = document.getElementById('outageList');
  const city = document.getElementById('filterCity').value.trim();
  const suburb = document.getElementById('filterSuburb').value.trim();
  const status = document.getElementById('filterStatus').value;

  const params = new URLSearchParams();
  if (city) params.set('city', city);
  if (suburb) params.set('suburb', suburb);
  if (status) params.set('status', status);

  list.innerHTML = '<p class="meta">Loading reports...</p>';
  try {
    const outages = await apiFetch(`/outages?${params.toString()}`);
    if (!outages.length) {
      list.innerHTML = '<div class="card"><p class="meta">No outage reports match your filters.</p></div>';
      return;
    }

    const user = getCurrentUser();
    list.innerHTML = outages.map((o) => `
      <div class="card" data-id="${o.id}">
        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem;">
          <h3>${escapeHtml(o.suburb)}, ${escapeHtml(o.city)}</h3>
          <div>
            ${o.is_verified ? '<span class="badge badge-verified">Verified</span>' : ''}
            <span class="badge ${badgeClass(o.status)}">${escapeHtml(o.status)}</span>
          </div>
        </div>
        <p style="margin:0.5rem 0;">${escapeHtml(o.description)}</p>
        <p class="meta">Reported by ${escapeHtml(o.reporter_name)} • ${new Date(o.created_at).toLocaleString()}</p>
        <div class="actions">
          <button class="btn btn-sm ${o.user_confirmed ? '' : 'btn-secondary'}" onclick="toggleConfirm(${o.id})">
            👍 ${o.user_confirmed ? 'Confirmed' : 'Confirm'} (${o.confirmations})
          </button>
          <button class="btn btn-secondary btn-sm" onclick="toggleComments(${o.id})">
            💬 Comments (${o.comment_count})
          </button>
          ${user && (user.id === o.user_id || user.role === 'admin') && o.status !== 'Restored'
            ? `<button class="btn btn-sm" onclick="markRestored(${o.id})">Mark Restored</button>` : ''}
          ${user && (user.id === o.user_id || user.role === 'admin')
            ? `<button class="btn btn-danger btn-sm" onclick="deleteOutage(${o.id})">Delete</button>` : ''}
        </div>
        <div id="comments-${o.id}" class="hidden" style="margin-top:0.75rem; border-top:1px solid var(--border); padding-top:0.75rem;"></div>
      </div>
    `).join('');
  } catch (err) {
    list.innerHTML = `<div class="msg msg-error">${escapeHtml(err.message)}</div>`;
  }
}

async function toggleConfirm(id) {
  if (!getToken()) return (window.location.href = 'login.html');
  await apiFetch(`/outages/${id}/confirm`, { method: 'POST' });
  loadOutages();
}

async function markRestored(id) {
  await apiFetch(`/outages/${id}/resolve`, { method: 'PATCH' });
  loadOutages();
}

async function deleteOutage(id) {
  if (!confirm('Delete this outage report?')) return;
  await apiFetch(`/outages/${id}`, { method: 'DELETE' });
  loadOutages();
}

async function toggleComments(id) {
  const box = document.getElementById(`comments-${id}`);
  if (!box.classList.contains('hidden')) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  const comments = await apiFetch(`/outages/${id}/comments`);
  box.innerHTML = `
    ${comments.map((c) => `<p style="font-size:0.88rem; margin-bottom:0.4rem;"><strong>${escapeHtml(c.author_name)}:</strong> ${escapeHtml(c.body)}</p>`).join('') || '<p class="meta">No updates yet.</p>'}
    ${getToken() ? `
      <form onsubmit="postComment(event, ${id})" style="display:flex; gap:0.5rem; margin-top:0.5rem;">
        <input type="text" id="comment-input-${id}" placeholder="Add an update..." required>
        <button class="btn btn-sm" type="submit">Post</button>
      </form>` : '<p class="meta">Sign in to post a comment.</p>'}
  `;
}

async function postComment(e, id) {
  e.preventDefault();
  const input = document.getElementById(`comment-input-${id}`);
  await apiFetch(`/outages/${id}/comments`, {
    method: 'POST',
    body: JSON.stringify({ body: input.value })
  });
  loadOutages();
}

document.addEventListener('DOMContentLoaded', () => {
  const user = getCurrentUser();
  if (user && user.default_area) {
    document.getElementById('filterSuburb').value = user.default_area;
  }

  document.getElementById('applyFiltersBtn').addEventListener('click', loadOutages);
  document.getElementById('toggleFormBtn').addEventListener('click', () => {
    if (!getToken()) return (window.location.href = 'login.html');
    document.getElementById('outageForm').classList.toggle('hidden');
  });
  document.getElementById('cancelFormBtn').addEventListener('click', () => {
    document.getElementById('outageForm').classList.add('hidden');
  });

  document.getElementById('outageForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('formMsg');
    try {
      await apiFetch('/outages', {
        method: 'POST',
        body: JSON.stringify({
          city: document.getElementById('city').value,
          suburb: document.getElementById('suburb').value,
          status: document.getElementById('status').value,
          description: document.getElementById('description').value
        })
      });
      e.target.reset();
      e.target.classList.add('hidden');
      loadOutages();
    } catch (err) {
      msg.innerHTML = `<div class="msg msg-error">${escapeHtml(err.message)}</div>`;
    }
  });

  loadOutages();
});