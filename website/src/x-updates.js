const accountUrl = 'https://x.com/ITopSkills';
const widgetUrl = 'https://platform.x.com/widgets.js';
const copy = document.documentElement.lang === 'zh-CN' ? {
  label: 'Latest Updates on X',
  close: '关闭 X 动态',
  loading: '正在加载 X 动态…',
  error: '暂时无法加载 X 动态，可能是网络或浏览器设置阻止了内容。',
  view: '前往 X 查看 ↗',
} : {
  label: 'Latest Updates on X',
  close: 'Close X updates',
  loading: 'Loading updates from X…',
  error: 'Unable to load updates. Your network or browser settings may be blocking X.',
  view: 'View on X ↗',
};
const xLogo = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.83L0 1.153h7.594l5.243 6.932zm-1.29 19.49h2.039L6.486 3.24H4.298z"/></svg>';

const component = document.createElement('div');
component.className = 'x-updates';
component.innerHTML = `
  <section class="x-updates__panel" id="x-updates-panel" aria-label="${copy.label}" aria-hidden="true" inert>
    <header class="x-updates__header">
      <span class="x-updates__identity">${xLogo}<span><strong>Top Skills Daily</strong><small>@ITopSkills</small></span></span>
      <button class="x-updates__close" type="button" aria-label="${copy.close}">×</button>
    </header>
    <div class="x-updates__content">
      <div class="x-updates__status" role="status" aria-live="polite">
        <span class="x-updates__spinner" aria-hidden="true"></span><p>${copy.loading}</p>
      </div>
      <div class="x-updates__timeline"></div>
    </div>
    <footer class="x-updates__footer"><a href="${accountUrl}" target="_blank" rel="noopener noreferrer">Follow @ITopSkills ↗</a></footer>
  </section>
  <button class="x-updates__toggle" type="button" aria-label="${copy.label}" aria-controls="x-updates-panel" aria-expanded="false" title="${copy.label}">${xLogo}</button>
`;
document.body.append(component);

const panel = component.querySelector('.x-updates__panel');
const toggle = component.querySelector('.x-updates__toggle');
const close = component.querySelector('.x-updates__close');
const status = component.querySelector('.x-updates__status');
const timeline = component.querySelector('.x-updates__timeline');
let started = false;
let refreshTimeline;

function showError() {
  status.replaceChildren();
  const message = document.createElement('p');
  message.textContent = copy.error;
  const link = document.createElement('a');
  link.href = accountUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = copy.view;
  status.append(message, link);
  status.hidden = false;
  timeline.hidden = true;
}

function loadTimeline() {
  const anchor = document.createElement('a');
  anchor.className = 'twitter-timeline';
  anchor.href = 'https://x.com/ITopSkills?ref_src=twsrc%5Etfw';
  anchor.textContent = 'Posts by ITopSkills';
  anchor.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  anchor.dataset.height = '440';
  timeline.append(anchor);

  let settled = false;
  let expired = false;
  let observedFrame;
  let frameLoaded = false;
  function checkFrame() {
    if (!observedFrame || !frameLoaded) return;
    const style = getComputedStyle(observedFrame);
    const bounds = observedFrame.getBoundingClientRect();
    const visible = style.visibility !== 'hidden' ||
      (panel.getAttribute('aria-hidden') === 'true' && observedFrame.style.visibility !== 'hidden');
    if (visible && style.display !== 'none' && bounds.width > 0 && bounds.height > 0) finish(true);
  }
  function watchFrame() {
    const frame = timeline.querySelector('iframe');
    if (frame && frame !== observedFrame) {
      observedFrame = frame;
      frameLoaded = false;
      frame.addEventListener('load', () => { frameLoaded = true; checkFrame(); }, { once: true });
      frame.addEventListener('error', () => finish(false), { once: true });
    }
    checkFrame();
  }
  refreshTimeline = () => {
    watchFrame();
    if (expired && !settled) finish(false);
  };
  const observer = new MutationObserver(() => {
    watchFrame();
  });
  const timer = setTimeout(() => {
    expired = true;
    if (panel.getAttribute('aria-hidden') === 'false') finish(false);
  }, 15000);
  function finish(success) {
    if (settled) return;
    settled = true;
    clearTimeout(timer);
    observer.disconnect();
    if (success) status.hidden = true;
    else showError();
  }
  observer.observe(timeline, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] });

  function initialize() {
    if (settled) return;
    if (!window.twttr || typeof window.twttr.ready !== 'function') {
      finish(false);
      return;
    }
    window.twttr.ready((twitter) => {
      if (settled) return;
      if (!twitter.widgets || typeof twitter.widgets.load !== 'function') {
        finish(false);
        return;
      }
      twitter.widgets.load(timeline);
      watchFrame();
    });
  }
  if (window.twttr && typeof window.twttr.ready === 'function') {
    initialize();
    return;
  }
  let script = document.querySelector(`script[src="${widgetUrl}"]`);
  if (!script) {
    script = document.createElement('script');
    script.async = true;
    script.src = widgetUrl;
    script.charset = 'utf-8';
    script.addEventListener('load', initialize, { once: true });
    script.addEventListener('error', () => finish(false), { once: true });
    document.head.append(script);
  } else {
    script.addEventListener('load', initialize, { once: true });
    script.addEventListener('error', () => finish(false), { once: true });
  }
}

function setOpen(open) {
  component.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  panel.setAttribute('aria-hidden', String(!open));
  panel.inert = !open;
  if (open && !started) {
    started = true;
    loadTimeline();
  } else if (open && refreshTimeline) {
    requestAnimationFrame(refreshTimeline);
  }
}

toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
close.addEventListener('click', () => { setOpen(false); toggle.focus(); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setOpen(false);
    toggle.focus();
  }
});
