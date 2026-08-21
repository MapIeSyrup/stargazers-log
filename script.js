// Fetch events.json and render a list of starred repositories.
// Usage: include script.js at the end of index.html

document.addEventListener('DOMContentLoaded', () => {
  const listContainer = document.getElementById('list');
  if (!listContainer) return;

  // show a lightweight loading state
  listContainer.textContent = 'Loading starred repositories…';

  fetch('events.json', {cache: "no-store"})
    .then(response => {
      if (!response.ok) throw new Error('Failed to load events.json: ' + response.status);
      return response.json();
    })
    .then(data => {
      renderList(data, listContainer);
    })
    .catch(err => {
      listContainer.innerHTML = '<div style="color:#b91c1c">Could not load starred repositories.</div>';
      console.error(err);
    });
});

function renderList(repos, container){
  if (!Array.isArray(repos) || repos.length === 0) {
    container.textContent = 'No starred repositories found.';
    return;
  }

  // sort by starred date desc if present
  repos.sort((a,b) => {
    const da = a.starred ? new Date(a.starred) : new Date(0);
    const db = b.starred ? new Date(b.starred) : new Date(0);
    return db - da;
  });

  const ul = document.createElement('ul');
  ul.className = 'starred-list';

  repos.forEach(repo => {
    const li = document.createElement('li');
    li.className = 'repo';

    const meta = document.createElement('div');
    meta.className = 'repo-meta';

    const nameLink = document.createElement('a');
    nameLink.className = 'name';
    nameLink.textContent = repo.name || '(unknown)';
    if (repo.url) {
      nameLink.href = repo.url;
      nameLink.target = '_blank';
      nameLink.rel = 'noopener noreferrer';
    } else {
      nameLink.href = '#';
    }

    const desc = document.createElement('span');
    desc.className = 'description';
    desc.textContent = repo.description || '';

    meta.appendChild(nameLink);
    if (repo.description) meta.appendChild(desc);

    const dateSpan = document.createElement('div');
    dateSpan.className = 'starred-on';
    if (repo.starred) {
      const d = new Date(repo.starred);
      if (!isNaN(d)) dateSpan.textContent = `Starred on ${d.toLocaleDateString()}`;
      else dateSpan.textContent = repo.starred;
    } else {
      dateSpan.textContent = '';
    }

    li.appendChild(meta);
    li.appendChild(dateSpan);
    ul.appendChild(li);
  });

  // replace container contents
  container.innerHTML = '';
  container.appendChild(ul);
}
