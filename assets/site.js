{ // Videos load from YouTube only when someone presses play. Without this file, the pictures are plain links to YouTube.
  document.addEventListener('click', e => {
    const a = e.target.closest('a.play');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    if (a.querySelector('iframe')) return;
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.id + '?autoplay=1&rel=0&playsinline=1';
    f.title = a.dataset.title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    a.append(f);
  });
  // Our own games: play on the page with a keyboard. Phones and tablets follow the link to a page of its own, where touch controls have room.
  document.querySelector('a.arcade')?.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || !matchMedia('(hover:hover) and (pointer:fine) and (min-width:700px)').matches) return;
    e.preventDefault();
    const a = e.currentTarget, f = document.createElement('iframe');
    f.className = 'arcade'; f.src = a.href; f.title = a.dataset.title; f.allow = 'autoplay; fullscreen; gamepad';
    f.onload = () => { f.focus(); f.contentWindow.focus(); f.scrollIntoView({ block: 'center' }); };
    a.replaceWith(f);
  });
  // One more view for this page. Nothing about the visitor is sent, automated browsers are left out, and a failure changes nothing.
  const count = document.currentScript?.dataset.count;
  if (count && location.hostname.endsWith('.github.io') && !navigator.webdriver)
    fetch(count, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true }).catch(() => {});
}
