'use strict';
document.querySelectorAll('.copy').forEach(button => {
  button.dataset.label = button.textContent;
  button.addEventListener('click', async () => {
    const text = button.closest('.code-head').nextElementSibling.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = 'Copied';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(button.closest('.code-head').nextElementSibling);
      selection.removeAllRanges(); selection.addRange(range);
      button.textContent = 'Selected — copy manually';
    }
    setTimeout(() => { button.textContent = button.dataset.label; }, 2500);
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      element.classList.add(element.matches('.phone') ? 'revealed' : 'in-view');
      observer.unobserve(element);
    }
  }, { threshold: 0.18 });
  document.querySelectorAll('.showcase .phone, .hero-art').forEach(element => observer.observe(element));
}

function httpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url;
  } catch {}
  return null;
}

function directoryText(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

async function directoryJson(url) {
  const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!response.ok) throw new Error('Catalogue unavailable');
  return response.json();
}

function providerCard(provider, url) {
  const card = document.createElement('details');
  const summary = document.createElement('summary');
  const badge = directoryText('span', provider.name.trim().slice(0, 1));
  badge.className = 'provider-icon';
  badge.setAttribute('aria-hidden', 'true');
  const icon = httpsUrl(provider.iconUrl);
  if (icon) {
    const image = new Image();
    image.alt = '';
    image.referrerPolicy = 'no-referrer';
    image.onload = () => badge.replaceChildren(image);
    image.src = icon.href === 'https://xviphook.github.io/assets/icon.png' ? 'assets/icon.png' : icon.href;
  }
  summary.append(badge, document.createTextNode(provider.name));
  const body = document.createElement('div');
  const configs = document.createElement('div');
  const open = directoryText('a', 'Open in xVIPHook');
  open.className = 'text-link';
  open.href = 'xviphook://provider?url=' + encodeURIComponent(url.href);
  const source = directoryText('a', 'View catalogue JSON');
  source.className = 'text-link';
  source.href = url.href;
  const links = document.createElement('div');
  links.className = 'provider-links';
  links.append(open, source);
  body.append(configs, links);
  card.append(summary, body);
  let loaded = false;
  card.addEventListener('toggle', async () => {
    if (!card.open || loaded) return;
    loaded = true;
    configs.textContent = 'Loading configs…';
    try {
      const catalogue = await directoryJson(url.href === 'https://xviphook.github.io/provider.json' ? 'provider.json' : url.href);
      if (!Array.isArray(catalogue.configs)) throw new Error('Invalid catalogue');
      const list = document.createDocumentFragment();
      for (const config of catalogue.configs) {
        const item = document.createElement('div');
        item.append(directoryText('strong', config.name));
        if (config.description) item.append(directoryText('p', config.description));
        const apps = document.createElement('ul');
        for (const app of config.apps || []) {
          apps.append(directoryText('li', app.name ? app.name + ' · ' + app.packageName : app.packageName));
        }
        item.append(apps);
        list.append(item);
      }
      configs.replaceChildren(list);
      if (!catalogue.configs.length) configs.textContent = 'This provider has no listed configs yet.';
    } catch {
      configs.textContent = 'Couldn’t load the configs. Open the catalogue JSON below or close and reopen to retry.';
      loaded = false;
    }
  });
  return card;
}

async function loadDirectory() {
  const root = document.getElementById('provider-list');
  try {
    const providers = await directoryJson('provider-list.json');
    const cards = document.createDocumentFragment();
    for (const provider of providers) {
      const url = httpsUrl(provider?.providerUrl);
      if (url && typeof provider.name === 'string' && provider.name.trim()) cards.append(providerCard(provider, url));
    }
    root.replaceChildren(cards);
    if (!root.childElementCount) root.textContent = 'No providers listed yet.';
  } catch {
    root.textContent = 'The directory couldn’t load. Refresh the page to try again.';
  }
}
loadDirectory();
