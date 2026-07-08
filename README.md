![Domaine product card preview](./domaine-product-card-preview.png)

## Project Structure

The main assessment files are:

- `snippets/domaine-product-card.liquid` - reusable product card snippet.
- `sections/domaine-product-card-demo.liquid` - demo section that renders the product card.
- `assets/domaine-product-card.js` - scoped JavaScript for swatch selection, image switching, hover behavior, and image alt updates.
- `src/tailwind.css` - TailwindCSS source file.
- `assets/theme.css` - compiled theme CSS used by Shopify.
- `templates/index.json` - homepage template that includes the demo section.
- `assets/*.jpg` - Figma product image assets used by the swatches.

## Implementation Notes

The product card is built as a reusable Shopify Liquid snippet and styled with TailwindCSS utility classes.

The card currently uses the Figma-provided demo product imagery for the color swatches. Each swatch stores its primary and secondary image through data attributes:

- `data-primary-image`
- `data-secondary-image`
- `data-image-alt`

JavaScript is scoped to the product card and only handles swatch selection, selected state, image switching, hover image behavior, and image alt text updates.

## Sale Logic

The sale badge and pricing UI are controlled by an `is_on_sale` value.

For the assessment demo, fallback price values are provided so the card can render correctly even when a Shopify product object is not passed into the snippet. If product data is available, the snippet can use the real Shopify `product.price` and `product.compare_at_price`.

Sale UI appears only when the compare-at price is greater than the current price.

## Accessibility

Swatches are implemented as real `<button>` elements, not divs. Each swatch includes:

- `aria-label`
- `aria-pressed`
- visible selected state
- keyboard support through native button behavior

The main product image alt text updates when a new swatch is selected.

## Edge Cases Handled

- The card still renders with fallback demo data if no Shopify product is passed.
- Missing secondary image falls back to the selected primary image.
- Non-sale products can render without the sale badge or compare-at price.
- Swatches remain keyboard accessible.
- JavaScript is scoped so multiple cards can be initialized safely.

## Assumptions

The assessment design uses fixed demo assets for each color. In a production Shopify theme, the color-to-image mapping would ideally come from product variant media, metafields, or a structured naming convention agreed with content/admin teams.