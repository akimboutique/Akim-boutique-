const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

async function loadProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  try {
    const response = await fetch('./products.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Impossible de charger les produits');
    const products = await response.json();
    const activeProducts = products.filter(product => product.active);
    grid.replaceChildren();

    if (activeProducts.length === 0) {
      grid.textContent = 'Aucun produit n’est disponible pour le moment. Revenez bientôt.';
      return;
    }

    activeProducts.forEach(product => {
      const card = document.createElement('article');
      card.className = 'offer-card product-card' + (product.featured ? ' featured' : '');

      const visual = document.createElement('div');
      visual.className = 'product-visual product-visual-' + product.visual;
      const cover = document.createElement('img');
      const fallbackFiles = { video: 'assets/product-video-promo.svg', web: 'assets/product-web-promo.svg' };
      cover.src = product.image || fallbackFiles[product.visual] || 'assets/cover-video-ia.svg';
      cover.alt = 'Visuel de présentation : ' + product.title;
      cover.loading = 'lazy';
      cover.decoding = 'async';
      visual.append(cover);

      const category = document.createElement('div');
      category.className = 'card-index';
      category.textContent = product.category;

      const title = document.createElement('h3');
      title.textContent = product.title;

      const description = document.createElement('p');
      description.textContent = product.description;

      const meta = document.createElement('div');
      meta.className = 'product-meta';
      const price = document.createElement('strong');
      price.textContent = product.price;
      const seller = document.createElement('span');
      seller.textContent = product.seller ? 'Proposé par ' + product.seller : 'Ressource numérique';
      meta.append(price, seller);

      const actions = document.createElement('div');
      actions.className = 'product-actions';
      const discover = document.createElement('a');
      discover.className = 'button button-quiet';
      discover.href = product.discoveryUrl;
      discover.target = '_blank';
      discover.rel = 'noopener noreferrer';
      discover.textContent = 'Découvrir le produit ↗';
      const buy = document.createElement('a');
      buy.className = 'button button-primary';
      buy.href = product.checkoutUrl;
      buy.target = '_blank';
      buy.rel = 'noopener noreferrer';
      buy.textContent = 'Acheter maintenant ↗';
      actions.append(discover, buy);

      const status = document.createElement('span');
      status.className = 'status';
      status.textContent = product.type === 'own' ? 'Produit AKIM BOUTIQUE' : 'Lien affilié Chariow';

      card.append(visual, category, title, description, meta, actions, status);
      grid.append(card);
    });
  } catch (error) {
    grid.textContent = 'Nos produits ne peuvent pas être affichés pour le moment. Merci de réessayer plus tard.';
    console.error(error);
  }
}
loadProducts();

const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav-link')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => observer.observe(section));
}
