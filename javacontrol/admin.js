async function loadAdminDashboard() {
  const user = getCurrentUser();
  if (!user || user.role !== 'admin') {
    window.location.href = 'index.html';
    return;
  }

  const metrics = await apiFetch('/admin/metrics');
  const s = metrics.summary;
  document.getElementById('metricsCards').innerHTML = `
    <div class="card"><p class="meta">Total Reports</p><div class="metric-val">${s.total_reports}</div></div>
    <div class="card"><p class="meta">Active Outages</p><div class="metric-val" style="color:var(--danger);">${s.active_outages}</div></div>
    <div class="card"><p class="meta">Verified Reports</p><div class="metric-val">${s.verified_reports}</div></div>
    <div class="card"><p class="meta">Avg Restore Time</p><div class="metric-val">${s.avg_restore_hours ?? '—'}h</div></div>
  `;

  document.getElementById('topSuburbs').innerHTML = metrics.top_suburbs
    .map((r) => `<tr><td>${r.suburb}</td><td>${r.city}</td><td>${r.report_count}</td></tr>`)
    .join('');

  const outages = await apiFetch('/outages');
  document.getElementById('adminOutages').innerHTML = outages.map((o) => `
    <tr>
      <td>${o.suburb}, ${o.city}</td>
      <td>${o.status}</td>
      <td>${o.is_verified ? 'Yes' : 'No'}</td>
      <td>
        <button class="btn btn-sm" onclick="toggleVerify(${o.id})">${o.is_verified ? 'Unverify' : 'Verify'}</button>
        <button class="btn btn-danger btn-sm" onclick="adminDelete(${o.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

async function toggleVerify(id) {
  await apiFetch(`/admin/outages/${id}/verify`, { method: 'PATCH' });
  loadAdminDashboard();
}

async function adminDelete(id) {
  if (!confirm('Remove this outage report?')) return;
  await apiFetch(`/admin/outages/${id}`, { method: 'DELETE' });
  loadAdminDashboard();
}

document.addEventListener('DOMContentLoaded', loadAdminDashboard);