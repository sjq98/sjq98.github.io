// Both pages pass their own copy and asset locations. Media filenames match the public archive.
function portfolio({projects, labels, media, captions, poster, ui}) {
  const find = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const menu = find('#menu');
  const nav = find('#nav');
  const modal = find('#case');
  const details = find('#details');
  const screening = find('#screening');

  function toggleNav(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.onclick = event => {
    const opening = !nav.classList.contains('open');
    toggleNav(opening);
    if (opening && !event.detail) nav.querySelector('a').focus();
  };
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) toggleNav(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggleNav(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('header')) toggleNav(false);
  });
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  function updateNav() {
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
    const threshold = Math.max(innerHeight * .33, nav.parentElement.offsetHeight + 4);
    const link = bottom ? links.at(-1) :
      links.filter(a => find(a.hash).getBoundingClientRect().top <= threshold).at(-1) || links[0];
    for (const a of links) {
      if (a === link) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateNav, {passive:true});
  window.addEventListener('resize', updateNav);
  updateNav();

  const hero = find('#intro');
  let onScreen = false;
  function setMotion() {
    hero.classList.toggle('visible', onScreen && !document.hidden && !modal.open);
    if (document.hidden) all('video').forEach(video => video.pause());
  }
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    setMotion();
  }).observe(hero);
  document.addEventListener('visibilitychange', setMotion);

  all('[data-type]').forEach(control => {
    control.onclick = () => {
      const kind = control.dataset.type;
      all('[data-type]').forEach(b => b.setAttribute('aria-pressed', String(b === control)));
      all('[data-kind]').forEach(item => item.hidden = kind !== 'all' && kind !== item.dataset.kind);
    };
  });

  function showMedia(viewer, file, play) {
    viewer.querySelector('video')?.pause();
    const name = file.split('.')[0];
    const video = file.endsWith('.mp4');
    const portrait = name.startsWith('item') || name === 'reel';
    viewer.classList.toggle('vertical', portrait);
    const asset = document.createElement(video ? 'video' : 'img');
    const label = labels[file];
    asset.onerror = () => {
      if (asset.parentNode !== viewer) return;
      viewer.innerHTML = `<div class="failure" role="alert">${ui.failed}<button>${ui.retry}</button><a href="${media + file}">${ui.direct}</a></div>`;
      viewer.querySelector('button').onclick = () => showMedia(viewer, file, true);
    };
    if (video) {
      asset.controls = true;
      asset.playsInline = true;
      asset.preload = play ? 'metadata' : 'none';
      asset.setAttribute('aria-label', label);
      asset.poster = media + (poster[name] || name + '.jpg');
      if (['orders','inventory','launch-en','launch-zh'].includes(name)) {
        captions.forEach(([code, title], index) => {
          const track = document.createElement('track');
          track.kind = 'subtitles';
          track.srclang = code;
          track.label = title;
          track.default = index === 0;
          track.src = media + name + '.' + code + '.vtt';
          track.onerror = () => {
            if (asset.parentNode !== viewer) return;
            const alert = document.createElement('div');
            alert.className = 'caption-error';
            alert.setAttribute('role','status');
            alert.innerHTML = `${ui.captions} <a href="${track.src}">${title} VTT</a>`;
            viewer.append(alert);
          };
          asset.append(track);
        });
      }
    } else {
      asset.alt = label;
    }
    viewer.replaceChildren(asset);
    asset.src = media + file;
    if (play && video) {
      // Native controls remain available when the browser requires a second gesture.
      asset.play().catch(error => {
        if (error.name === 'NotSupportedError') asset.onerror();
      });
    }
  }

  function openProject(id) {
    toggleNav(false);
    screening?.querySelector('video')?.pause();
    modal.classList.toggle('qr', id === 'qr');
    if (id === 'qr') {
      details.innerHTML = ui.qr;
    } else {
      const project = projects[id];
      const controls = project.files.map((file, i) =>
        `<button aria-pressed="${i === 0}">${labels[file]}</button>`).join('');
      const repo = project.repo ? `<a class="go" href="https://github.com/sjq98/${project.repo}">GitHub ↗</a>` : '';
      details.innerHTML = `
        <div class="kicker">${project.name}</div>
        <h2 id="modtitle">${project.title}</h2>
        <div class="viewer"></div>
        <div class="switch" role="group" aria-label="${ui.media}">${controls}</div>
        <p>${project.body}</p>
        ${project.proof ? `<p>${project.proof}</p>` : ''}
        ${project.tech ? `<div class="meta">${project.tech}${repo}</div>` : ''}`;
      const viewer = details.querySelector('.viewer');
      const buttons = details.querySelectorAll('.switch button');
      buttons.forEach((button, i) => {
        button.onclick = () => {
          buttons.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
          showMedia(viewer, project.files[i], true);
        };
      });
      showMedia(viewer, project.files[0], true);
    }
    modal.showModal();
    modal.scrollTop = 0;
    setMotion();
  }
  all('[data-open]').forEach(button => button.onclick = () => openProject(button.dataset.open));
  find('#close').onclick = () => modal.close();
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    details.querySelector('video')?.pause();
    details.replaceChildren();
    setMotion();
  });

  if (screening) {
    const programme = all('[data-film]');
    programme.forEach(button => {
      button.onclick = () => {
        programme.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
        showMedia(screening, button.dataset.film + '.mp4', true);
      };
    });
    showMedia(screening, programme[0].dataset.film + '.mp4', false);
  }
}
