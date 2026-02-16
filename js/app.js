document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHeroStats();
  initFamilyTree();
  initFamilyCards();
  initGallery();
  initDocuments();
  initTimeline();
  initSearch();
  initScrollAnimations();
});

/* ===== Navigation ===== */
function initNav() {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

/* ===== Hero Stats ===== */
function initHeroStats() {
  document.getElementById('stat-members').textContent = totalMembers;
  document.getElementById('stat-generations').textContent = totalGenerations;
  document.getElementById('stat-branches').textContent = directChildren;
}

/* ===== Family Tree ===== */
function initFamilyTree() {
  const container = document.getElementById('tree-root');
  renderTree(container, familyData, true);

  document.getElementById('btn-expand-all').addEventListener('click', () => {
    document.querySelectorAll('.tree-children.hidden').forEach(el => {
      el.classList.remove('hidden');
    });
    document.querySelectorAll('.node-toggle').forEach(el => {
      el.textContent = '−';
    });
  });

  document.getElementById('btn-collapse-all').addEventListener('click', () => {
    document.querySelectorAll('.tree-children').forEach(el => {
      el.classList.add('hidden');
    });
    document.querySelectorAll('.node-toggle').forEach(el => {
      el.textContent = '+';
    });
    // Keep first level open
    const rootChildren = container.querySelector('.tree-children');
    if (rootChildren) {
      rootChildren.classList.remove('hidden');
      container.querySelector('.node-toggle').textContent = '−';
    }
  });
}

function formatDates(node) {
  if (!node.birth && !node.death) return '';
  if (node.birth && node.death) return `${node.birth} - ${node.death}`;
  if (node.birth) return `${node.birth}`;
  return `\u2020 ${node.death}`;
}

function renderTree(container, node, expanded = false) {
  const treeNode = document.createElement('div');
  treeNode.className = 'tree-node';
  treeNode.dataset.id = node.id;

  const card = document.createElement('div');
  card.className = `node-card gen-${Math.min(node.generation, 5)}`;
  if (expanded) card.classList.add('expanded');

  const photo = getMainPhoto(node.id);
  if (photo) {
    const imgEl = document.createElement('img');
    imgEl.className = 'node-photo';
    imgEl.src = photo;
    imgEl.alt = node.name;
    imgEl.loading = 'lazy';
    card.appendChild(imgEl);
  }

  const nameEl = document.createElement('div');
  nameEl.className = 'node-name';
  nameEl.textContent = node.name;
  card.appendChild(nameEl);

  if (node.nickname) {
    const nickEl = document.createElement('div');
    nickEl.className = 'node-nickname';
    nickEl.textContent = `"${node.nickname}"`;
    card.appendChild(nickEl);
  }

  const dates = formatDates(node);
  if (dates) {
    const dateEl = document.createElement('div');
    dateEl.className = 'node-dates';
    dateEl.textContent = dates;
    card.appendChild(dateEl);
  }

  if (node.spouse) {
    const spouseEl = document.createElement('div');
    spouseEl.className = 'node-spouse';
    spouseEl.innerHTML = `&#9829; ${node.spouse}`;
    card.appendChild(spouseEl);
  }

  if (node.label) {
    const labelEl = document.createElement('div');
    labelEl.className = 'node-label';
    labelEl.textContent = node.label;
    card.appendChild(labelEl);
  }

  const docName = memberDocsMap[node.id];
  if (docName) {
    const docEl = document.createElement('div');
    docEl.className = 'node-doc';
    docEl.innerHTML = `&#128196; ${docName}`;
    card.appendChild(docEl);
  }

  card.addEventListener('click', (e) => {
    e.stopPropagation();
    showMemberModal(node);
  });

  treeNode.appendChild(card);

  if (node.children && node.children.length > 0) {
    const toggleBtn = document.createElement('div');
    toggleBtn.className = 'node-toggle';
    toggleBtn.textContent = expanded ? '−' : '+';
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const childrenContainer = treeNode.querySelector(':scope > .tree-children');
      if (childrenContainer) {
        const isHidden = childrenContainer.classList.toggle('hidden');
        toggleBtn.textContent = isHidden ? '+' : '−';
        card.classList.toggle('expanded', !isHidden);
      }
    });
    card.appendChild(toggleBtn);

    const childrenContainer = document.createElement('div');
    childrenContainer.className = `tree-children${expanded ? '' : ' hidden'}`;

    node.children.forEach(child => {
      renderTree(childrenContainer, child, false);
    });

    treeNode.appendChild(childrenContainer);
  }

  container.appendChild(treeNode);
}

/* ===== Family Cards ===== */
function initFamilyCards() {
  const grid = document.getElementById('family-grid');

  familyData.children.forEach(child => {
    const card = document.createElement('div');
    card.className = 'family-card fade-in';

    const initials = child.name.split(' ').map(n => n[0]).join('');
    const childCount = child.children ? child.children.length : 0;
    const totalDesc = countMembers(child) - 1;

    const dates = formatDates(child);
    const photo = getMainPhoto(child.id);
    card.innerHTML = `
      <div class="family-card-header">
        ${photo
          ? `<img class="family-card-photo" src="${photo}" alt="${child.name}" loading="lazy">`
          : `<div class="family-card-avatar gen-2">${initials}</div>`
        }
        <div class="family-card-info">
          <h3>${child.name}${child.nickname ? ` <span class="nickname">"${child.nickname}"</span>` : ''}</h3>
          <span class="order">${child.order}\u00ba filho(a) de Juichi</span>
          ${dates ? `<span class="card-dates">${dates}</span>` : ''}
          ${child.spouse ? `<span class="card-spouse">&#9829; ${child.spouse}</span>` : ''}
        </div>
      </div>
      ${childCount > 0 ? `
        <div class="family-card-children">
          ${child.children.map(gc => `
            <span class="child-tag${gc.children && gc.children.length > 0 ? ' has-children' : ''}">${gc.name}</span>
          `).join('')}
        </div>
        <div class="family-card-count">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          ${totalDesc} descendente${totalDesc !== 1 ? 's' : ''}
        </div>
      ` : `
        <div class="family-card-count">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          Sem descendentes registrados
        </div>
      `}
    `;

    card.addEventListener('click', () => showMemberModal(child));
    grid.appendChild(card);
  });
}

/* ===== Member Modal ===== */
function showMemberModal(member) {
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body');

  const genLabels = {
    1: 'Patriarca - 1\u00aa Gera\u00e7\u00e3o',
    2: '2\u00aa Gera\u00e7\u00e3o - Filho(a) de Juichi',
    3: '3\u00aa Gera\u00e7\u00e3o - Neto(a)',
    4: '4\u00aa Gera\u00e7\u00e3o - Bisneto(a)',
    5: '5\u00aa Gera\u00e7\u00e3o - Tataraneto(a)'
  };

  let ancestorPath = findAncestorPath(familyData, member.id);

  const dates = formatDates(member);
  const spouseDates = member.spouseBirth || member.spouseDeath
    ? ` (${member.spouseBirth || ''}${member.spouseDeath ? ' - ' + member.spouseDeath : ''})`
    : '';

  const photos = getAllPhotos(member.id);

  body.innerHTML = `
    ${photos.length > 0 ? `
      <div class="modal-gallery">
        <div class="modal-gallery-main">
          <img src="${photos[0]}" alt="${member.name}" id="modal-main-photo" onclick="openLightbox(this.src)">
        </div>
        ${photos.length > 1 ? `
          <div class="modal-gallery-thumbs">
            ${photos.map((p, i) => `<img src="${p}" alt="Foto ${i + 1}" class="${i === 0 ? 'active' : ''}" onclick="document.getElementById('modal-main-photo').src=this.src; this.parentElement.querySelectorAll('img').forEach(t=>t.classList.remove('active')); this.classList.add('active');" loading="lazy">`).join('')}
          </div>
        ` : ''}
      </div>
    ` : ''}
    <h3 class="modal-member-name">${member.name}</h3>
    ${member.nickname ? `<p class="modal-member-nickname">"${member.nickname}"</p>` : ''}
    ${memberDocsMap[member.id] ? `<p class="modal-member-doc">&#128196; ${memberDocsMap[member.id]}</p>` : ''}
    <p class="modal-member-gen">${genLabels[member.generation] || ''}</p>
    ${dates ? `
      <div class="modal-info-row">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span>${dates}</span>
      </div>
    ` : ''}
    ${member.spouse ? `
      <div class="modal-info-row spouse-row">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
        <span>${member.spouse}${spouseDates}</span>
      </div>
    ` : ''}
    ${ancestorPath.length > 1 ? `
      <div class="modal-section">
        <h4>Linhagem</h4>
        <p style="font-size: 0.9rem; color: var(--color-text-light);">
          ${ancestorPath.map(a => a.name).join(' \u2192 ')}
        </p>
      </div>
    ` : ''}
    ${member.children && member.children.length > 0 ? `
      <div class="modal-section">
        <h4>Filhos (${member.children.length})</h4>
        <div class="modal-children-list">
          ${member.children.map(child => `
            <div class="modal-child-item" onclick="closeModal(); setTimeout(() => showMemberModal(familyData.children ? findNodeById(familyData, '${child.id}') || ${JSON.stringify(child).replace(/'/g, "\\'")} : ${JSON.stringify(child).replace(/'/g, "\\'")}, 100)">
              <div>
                <span class="child-name">${child.name}</span>
                ${child.nickname ? `<span class="child-nickname">"${child.nickname}"</span>` : ''}
                ${child.birth ? `<span class="child-dates">${formatDates(child)}</span>` : ''}
                ${child.spouse ? `<span class="child-spouse">&#9829; ${child.spouse}</span>` : ''}
              </div>
              <span class="grandchildren">
                ${child.children && child.children.length > 0
                  ? child.children.map(gc => gc.name).join(', ')
                  : ''}
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}
    <div class="modal-section">
      <h4>Estat\u00edsticas</h4>
      <p style="font-size: 0.9rem; color: var(--color-text-light);">
        Total de descendentes: ${countMembers(member) - 1}
      </p>
    </div>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function findAncestorPath(root, targetId, path = []) {
  path = [...path, root];
  if (root.id === targetId) return path;
  if (root.children) {
    for (const child of root.children) {
      const result = findAncestorPath(child, targetId, path);
      if (result) return result;
    }
  }
  return null;
}

function findNodeById(root, id) {
  if (root.id === id) return root;
  if (root.children) {
    for (const child of root.children) {
      const found = findNodeById(child, id);
      if (found) return found;
    }
  }
  return null;
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = src;
  lb.classList.add('active');
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('active');
  // Hide gallery nav buttons and caption when closing
  const prev = lb.querySelector('.lb-prev');
  const next = lb.querySelector('.lb-next');
  const caption = document.getElementById('lightbox-caption');
  if (prev) prev.style.display = 'none';
  if (next) next.style.display = 'none';
  if (caption) caption.style.display = 'none';
}

/* ===== Gallery ===== */
function initGallery() {
  const filtersContainer = document.getElementById('gallery-filters');
  const grid = document.getElementById('gallery-grid');
  let currentAlbum = 'encontros';
  let lightboxPhotos = [];
  let lightboxIndex = 0;

  // Render filter buttons
  galleryData.forEach(album => {
    const btn = document.createElement('button');
    btn.className = `gallery-filter${album.id === 'encontros' ? ' active' : ''}`;
    btn.textContent = album.title;
    btn.dataset.album = album.id;
    btn.onclick = () => setFilter(album.id);
    filtersContainer.appendChild(btn);
  });

  const allBtn = document.createElement('button');
  allBtn.className = 'gallery-filter';
  allBtn.textContent = 'Todas';
  allBtn.dataset.album = 'all';
  allBtn.onclick = () => setFilter('all');
  filtersContainer.appendChild(allBtn);

  function setFilter(albumId) {
    currentAlbum = albumId;
    filtersContainer.querySelectorAll('.gallery-filter').forEach(b => b.classList.remove('active'));
    filtersContainer.querySelector(`[data-album="${albumId}"]`).classList.add('active');
    renderGallery();
  }

  function renderGallery() {
    grid.innerHTML = '';
    lightboxPhotos = [];

    const albums = currentAlbum === 'all' ? galleryData : galleryData.filter(a => a.id === currentAlbum);

    albums.forEach(album => {
      album.photos.forEach(photo => {
        const src = `${album.folder}/${photo.file}`;
        lightboxPhotos.push({ src, caption: photo.caption || '' });
      });
    });

    lightboxPhotos.forEach((photo, idx) => {
      const item = document.createElement('div');
      item.className = 'gallery-item fade-in';
      item.innerHTML = `
        <img src="${photo.src}" alt="${photo.caption || 'Foto da fam\u00edlia'}" loading="lazy">
        ${photo.caption ? `<div class="gallery-caption">${photo.caption}</div>` : ''}
      `;
      item.onclick = () => openGalleryLightbox(idx);
      grid.appendChild(item);
    });
  }

  function updateLightbox() {
    const photo = lightboxPhotos[lightboxIndex];
    document.getElementById('lightbox-img').src = photo.src;
    let captionEl = document.getElementById('lightbox-caption');
    if (!captionEl) {
      captionEl = document.createElement('div');
      captionEl.id = 'lightbox-caption';
      captionEl.className = 'lightbox-caption';
      document.getElementById('lightbox').appendChild(captionEl);
    }
    captionEl.textContent = photo.caption || '';
    captionEl.style.display = photo.caption ? '' : 'none';
  }

  function openGalleryLightbox(idx) {
    lightboxIndex = idx;
    const lb = document.getElementById('lightbox');
    lb.classList.add('active');
    updateLightbox();

    // Add nav buttons if not present
    if (!lb.querySelector('.lb-prev')) {
      const prev = document.createElement('button');
      prev.className = 'lb-prev';
      prev.innerHTML = '&#10094;';
      prev.onclick = (e) => { e.stopPropagation(); navigateLb(-1); };
      lb.appendChild(prev);

      const next = document.createElement('button');
      next.className = 'lb-next';
      next.innerHTML = '&#10095;';
      next.onclick = (e) => { e.stopPropagation(); navigateLb(1); };
      lb.appendChild(next);
    }
    lb.querySelector('.lb-prev').style.display = '';
    lb.querySelector('.lb-next').style.display = '';
  }

  function navigateLb(dir) {
    lightboxIndex += dir;
    if (lightboxIndex < 0) lightboxIndex = lightboxPhotos.length - 1;
    if (lightboxIndex >= lightboxPhotos.length) lightboxIndex = 0;
    updateLightbox();
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') navigateLb(-1);
    if (e.key === 'ArrowRight') navigateLb(1);
    if (e.key === 'Escape') closeLightbox();
  });

  renderGallery();
}

/* ===== Documents ===== */
function initDocuments() {
  const grid = document.getElementById('docs-grid');

  const icons = {
    ship: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 1v4"/></svg>',
    scroll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/></svg>',
    landmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',
    language: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>',
    "id-card": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/><line x1="6" y1="14" x2="10" y2="14"/><line x1="6" y1="17" x2="14" y2="17"/></svg>',
    "file-text": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>'
  };

  documentsData.forEach(doc => {
    const card = document.createElement('div');
    card.className = 'doc-card fade-in';
    const docPhotos = docPhotosMap[doc.id];
    const previewImg = docPhotos ? `${docPhotos.folder}/${docPhotos.files[0]}` : null;
    card.innerHTML = `
      ${previewImg ? `<img class="doc-card-preview" src="${previewImg}" alt="${doc.title}" loading="lazy">` : ''}
      <div class="doc-card-icon">${icons[doc.icon] || icons['file-text']}</div>
      <h3>${doc.title}</h3>
      <p>${doc.description}</p>
      ${docPhotos ? `<span class="doc-card-count">${docPhotos.files.length} imagem(ns)</span>` : ''}
    `;
    card.addEventListener('click', () => {
      if (docPhotos) showDocModal(doc, docPhotos);
    });
    grid.appendChild(card);
  });
}

function showDocModal(doc, docPhotos) {
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body');
  const allImages = docPhotos.files.map(f => `${docPhotos.folder}/${f}`);

  body.innerHTML = `
    <h3 class="modal-member-name">${doc.title}</h3>
    <p class="modal-member-gen">${doc.description}</p>
    <div class="doc-gallery">
      ${allImages.map((img, i) => `
        <img src="${img}" alt="${doc.title} - ${i + 1}" loading="lazy" onclick="openLightbox(this.src)">
      `).join('')}
    </div>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/* ===== Timeline ===== */
function initTimeline() {
  const timeline = document.getElementById('timeline');

  const events = [
    {
      year: '1929',
      title: 'Primeiros Nishida no Brasil',
      text: 'Ayako, a filha mais corajosa e aventureira da fam\u00edlia, imigrou para o Brasil com seu marido Ko Kanemoto, acompanhados de Mitsuo Nishida e Mineo Kanemoto. Desembarcaram em 30/12/1929. Mitsuo, ent\u00e3o com 12 anos, foi o primeiro com o sobrenome Nishida a pisar o cais de Santos.'
    },
    {
      year: '1931',
      title: 'Chegada da Fam\u00edlia ao Brasil',
      text: 'Juichi e Koyo Nishida, ambos com 44 anos, partiram de Kobe no navio Kawachi-Maru em 18 de fevereiro com seis filhos: Benzo, Fumiko, Namiko, Tadashi, Akira e Asawo. Ap\u00f3s dois meses de dura viagem mar\u00edtima, desembarcaram em Santos em 17 de abril de 1931.'
    },
    {
      year: '1931',
      title: 'Fazenda S\u00e3o Francisco',
      text: 'Ap\u00f3s o desembarque, a fam\u00edlia partiu de trem para a Esta\u00e7\u00e3o Tibiri\u00e7\u00e1, com destino \u00e0 Fazenda S\u00e3o Francisco, na regi\u00e3o de Ribeir\u00e3o Preto, onde permaneceram por dois anos por obriga\u00e7\u00f5es da pol\u00edtica imigrat\u00f3ria brasileira.'
    },
    {
      year: '1933',
      title: 'Mudan\u00e7a para Jaboticabal',
      text: 'Cumprido o per\u00edodo obrigat\u00f3rio, j\u00e1 com autonomia e sem v\u00ednculos contratuais, a fam\u00edlia mudou-se para a regi\u00e3o de Jaboticabal, onde trabalharam como arrendat\u00e1rios em uma fazenda de caf\u00e9.'
    },
    {
      year: '~1934',
      title: 'Casamento de Fumiko',
      text: 'Fumiko saiu de casa para se casar com Mineo Kanemoto (que imigrara antes com Ayako e Mitsuo), indo morar em Rancharia. Em 29/05/1935 nasceu Takio, o primeiro neto de Juichi e Koyo em solo brasileiro.'
    },
    {
      year: '~1937',
      title: 'Mudan\u00e7a para Mar\u00edlia',
      text: 'De Jaboticabal, onde permaneceram por 3 ou 4 anos, a fam\u00edlia mudou-se para Mar\u00edlia, onde se reuniram novamente com as filhas Fumiko e Ayako e suas fam\u00edlias.'
    },
    {
      year: '~1940',
      title: 'An\u00e1polis, Distrito de Tup\u00e3',
      text: 'A fam\u00edlia mudou-se para An\u00e1polis, distrito de Tup\u00e3, reunindo todos os membros. Benzo era o cabe\u00e7a do cl\u00e3, trabalhando na lavoura de caf\u00e9 e algod\u00e3o com os pais e irm\u00e3os. Tadashi aventurava-se em Tup\u00e3 como dentista pr\u00e1tico. Nesse per\u00edodo, a fam\u00edlia perdeu Mitsuo, vitimado por crise de apendicite.'
    },
    {
      year: '~1945',
      title: 'Separa\u00e7\u00e3o dos Ramos',
      text: 'Ayako Kanemoto foi para Adamantina, onde logo depois juntou-se a irm\u00e3 Fumiko, estabelecendo-se no ramo de com\u00e9rcio de m\u00f3veis. Tadashi foi para Pacaembu trabalhar como dentista pr\u00e1tico e no com\u00e9rcio.'
    },
    {
      year: '1949',
      title: 'Estabelecimento em Irapuru',
      text: 'A fam\u00edlia Nishida \u2014 os pais Juichi e Koyo com Benzo, Akira e Asawo \u2014 mudou-se para Irapuru, onde se estabeleceram no ramo de beneficiamento e com\u00e9rcio de arroz.'
    },
    {
      year: '~1955',
      title: 'Fam\u00edlia Completa no Brasil',
      text: 'O primog\u00eanito Tomio, que vivia e trabalhava em Dairen (Manch\u00faria, China) desde os 14 anos, retornou ao Jap\u00e3o em 1947 e em meados da d\u00e9cada de 50 veio para Irapuru com sua fam\u00edlia completa, reunindo enfim todos os Nishida em solo brasileiro.'
    },
    {
      year: '1956',
      title: 'Falecimento do Patriarca',
      text: 'O patriarca Juichi Nishida faleceu em 20/11/1956 em Irapuru. Sua esposa Koyo faleceu em 08/04/1958. Deixaram um legado de trabalho, sacrif\u00edcio e dedica\u00e7\u00e3o \u00e0 fam\u00edlia.'
    },
    {
      year: '1960+',
      title: 'Diversifica\u00e7\u00e3o em Irapuru',
      text: 'Em Irapuru, a fam\u00edlia dedicou-se ao beneficiamento de arroz, depois tornou-se granjeira na produ\u00e7\u00e3o de ovos e voltou \u00e0 \u00e1rea agr\u00edcola com cultivo de uvas, caf\u00e9 e outros produtos.'
    },
    {
      year: '2010',
      title: 'Comemora\u00e7\u00e3o dos 80 Anos',
      text: 'Em 24/07/2010, a fam\u00edlia celebrou os 80 anos de imigra\u00e7\u00e3o, com discurso de Alfredo Tsunechiro e organiza\u00e7\u00e3o de Mario Nishida, Irineu Yoshio, Paulo Kanemoto e H\u00e9lio Nishida. Cerca de 140 pessoas entre membros e convidados.'
    }
  ];

  events.forEach(event => {
    const item = document.createElement('div');
    item.className = 'timeline-item fade-in';
    item.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-year">${event.year}</div>
        <h3>${event.title}</h3>
        <p>${event.text}</p>
      </div>
    `;
    timeline.appendChild(item);
  });
}

/* ===== Search ===== */
function initSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');

  const allMembers = flattenTree(familyData);

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    if (query.length < 2) {
      results.classList.remove('active');
      return;
    }

    const matches = allMembers.filter(m =>
      m.name.toLowerCase().includes(query) ||
      (m.spouse && m.spouse.toLowerCase().includes(query)) ||
      (m.nickname && m.nickname.toLowerCase().includes(query))
    );

    if (matches.length === 0) {
      results.innerHTML = '<div class="search-result-item"><span class="result-name">Nenhum resultado encontrado</span></div>';
      results.classList.add('active');
      return;
    }

    results.innerHTML = matches.slice(0, 8).map(m => `
      <div class="search-result-item" data-id="${m.id}">
        <div class="result-name">${highlightMatch(m.name, query)}</div>
        <div class="result-path">${m.path}</div>
      </div>
    `).join('');

    results.querySelectorAll('.search-result-item[data-id]').forEach(item => {
      item.addEventListener('click', () => {
        const member = allMembers.find(m => m.id === item.dataset.id);
        if (member) {
          showMemberModal(member.node);
          results.classList.remove('active');
          input.value = '';
        }
      });
    });

    results.classList.add('active');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      results.classList.remove('active');
    }
  });
}

function flattenTree(node, path = '', list = []) {
  const currentPath = path ? `${path} \u2192 ${node.name}` : node.name;
  list.push({
    id: node.id,
    name: node.name,
    spouse: node.spouse || '',
    nickname: node.nickname || '',
    generation: node.generation,
    path: currentPath,
    node: node
  });
  if (node.children) {
    node.children.forEach(child => flattenTree(child, currentPath, list));
  }
  return list;
}

function highlightMatch(text, query) {
  const idx = text.toLowerCase().indexOf(query);
  if (idx === -1) return text;
  return text.substring(0, idx) +
    '<strong style="color: var(--color-primary)">' +
    text.substring(idx, idx + query.length) +
    '</strong>' +
    text.substring(idx + query.length);
}

/* ===== Scroll Animations ===== */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Re-observe dynamically added elements
  const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === 1) {
          if (node.classList && node.classList.contains('fade-in')) {
            observer.observe(node);
          }
          node.querySelectorAll && node.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
        }
      });
    });
  });

  mutationObserver.observe(document.body, { childList: true, subtree: true });
}
