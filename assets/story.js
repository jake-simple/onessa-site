const watch = document.querySelector('#watch');
if (watch) {
  watch.addEventListener('click', () => {
    const video = document.querySelector('#film');
    video.scrollIntoView({block:'center'});
    video.focus({preventScroll:true});
    video.play().catch(() => {});
  });
}
const devices = document.querySelectorAll('.devices button');
for (const button of devices) {
  button.addEventListener('click', () => {
    for (const item of devices) {
      item.setAttribute('aria-pressed', String(item === button));
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
    }
  });
}
document.querySelector('nav [hreflang]').addEventListener('click', event => {
  try { localStorage.setItem('lang', event.currentTarget.hreflang); } catch {}
});
