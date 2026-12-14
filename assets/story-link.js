const link = document.querySelector('.story-link');
const referrer = document.referrer && new URL(document.referrer);
if (referrer && referrer.origin === location.origin &&
    [link.pathname, link.pathname + 'ko.html'].includes(referrer.pathname)) {
  link.href = referrer.pathname;
} else {
  let korean = navigator.language.startsWith('ko');
  try {
    const saved = localStorage.getItem('lang');
    if (saved) korean = saved === 'ko';
  } catch {}
  if (korean) link.href += 'ko.html';
}
