(() => {
  if (window.DomaineProductCard) {
    window.DomaineProductCard.initCards();
    return;
  }

  const cardSelector = '[data-domaine-product-card]';
  const initializedAttribute = 'data-domaine-product-card-ready';

  const setImageSource = (image, src) => {
    if (!src || image.getAttribute('src') === src) return;

    image.setAttribute('src', src);
  };

  const setSelectedSwatch = (card, image, swatches, swatch) => {
    const primaryImage = swatch.dataset.primaryImage;
    const secondaryImage = swatch.dataset.secondaryImage;
    const isCardHovered = card.matches(':hover');
    const imageAlt = swatch.dataset.imageAlt;


    const setImageAlt = (image, alt) => {
  if (!alt || image.getAttribute('alt') === alt) return;

  image.setAttribute('alt', alt);
};
    if (!primaryImage) return;

    setImageSource(image, isCardHovered && secondaryImage ? secondaryImage : primaryImage);

    swatches.forEach((item) => {
      const isSelected = item === swatch;

      item.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      item.classList.toggle('ring-1', isSelected);
      item.classList.toggle('ring-neutral-900', isSelected);
    });
  };

  const initCard = (card) => {
    if (card.hasAttribute(initializedAttribute)) return;

    const image = card.querySelector('[data-product-card-image]');
    const swatches = Array.from(card.querySelectorAll('[data-primary-image]'));

    if (!image || swatches.length === 0) return;

    card.setAttribute(initializedAttribute, 'true');

    let selectedSwatch = card.querySelector('[aria-pressed="true"]') || swatches[0];

    setSelectedSwatch(card, image, swatches, selectedSwatch);

    swatches.forEach((swatch) => {
      swatch.addEventListener('pointerdown', () => {
      swatch.dataset.pointerInteraction = 'true';
    });

    swatch.addEventListener('click', () => {
      selectedSwatch = swatch;
      setSelectedSwatch(card, image, swatches, selectedSwatch);

      if (swatch.dataset.pointerInteraction === 'true') {
        swatch.blur();
        delete swatch.dataset.pointerInteraction;
      }
    });
    });

    card.addEventListener('mouseenter', () => {
      setImageSource(image, selectedSwatch.dataset.secondaryImage);
    });

    card.addEventListener('mouseleave', () => {
      setImageSource(image, selectedSwatch.dataset.primaryImage);
    });
  };

  const initCards = (container = document) => {
    container.querySelectorAll(cardSelector).forEach(initCard);
  };

  window.DomaineProductCard = { initCards };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initCards());
  } else {
    initCards();
  }

  document.addEventListener('shopify:section:load', (event) => {
    initCards(event.target);
  });
})();