/**
 * loads and decorates the cards-icon block
 *
 * Expected authored structure (one row per card, two cells):
 *   cell 1: icon slot (typically empty in the source)
 *   cell 2: content — h3 (title) and description paragraph(s)
 *
 * Each card renders a blue outline icon above the title and description.
 * When the source provides its own icon/image it is kept; otherwise a
 * default icon is applied per card position.
 *
 * @param {Element} block The cards-icon block element
 */

// default icons cycled through by card position
const DEFAULT_ICONS = ['hand-heart', 'praying-hands', 'book-open', 'heart'];

export default function decorate(block) {
  [...block.children].forEach((row, i) => {
    row.classList.add('cards-icon-card');
    const cells = [...row.children];

    // first cell is the icon slot, remaining cell(s) are content
    const [iconCell, ...rest] = cells;
    const content = rest[rest.length - 1] || iconCell;

    if (iconCell && iconCell !== content) {
      iconCell.classList.add('cards-icon-visual');
      const hasMedia = iconCell.querySelector('picture, img, svg');
      if (!hasMedia) {
        const icon = document.createElement('span');
        icon.className = 'cards-icon-glyph';
        icon.setAttribute('aria-hidden', 'true');
        icon.style.setProperty('--cards-icon-src', `url('/icons/${DEFAULT_ICONS[i % DEFAULT_ICONS.length]}.svg')`);
        iconCell.append(icon);
      }
    }

    content.classList.add('cards-icon-content');
  });
}
