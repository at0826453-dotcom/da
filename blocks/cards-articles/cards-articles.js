/**
 * loads and decorates the cards-articles block
 *
 * Expected authored structure (one row per article, two cells):
 *   cell 1: media (picture)
 *   cell 2: content — a category paragraph (<strong>), a meta paragraph
 *           (date · read time), and an h3 with the article title link
 *
 * Each card renders the image with the category as a pill overlay, then the
 * meta line and the title below. The whole card links to the article.
 *
 * @param {Element} block The cards-articles block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('cards-articles-card');
    const cells = [...row.children];

    const mediaCell = cells.find((c) => c.querySelector('picture') && c.textContent.trim() === '');
    const contentCell = cells.find((c) => c !== mediaCell) || cells[cells.length - 1];

    if (mediaCell) mediaCell.classList.add('cards-articles-visual');
    if (contentCell) contentCell.classList.add('cards-articles-content');

    // the title link, if present, makes the whole card clickable
    const titleLink = contentCell?.querySelector('h3 a, h2 a');
    const href = titleLink?.getAttribute('href');

    // move the category (first <strong> paragraph) onto the image as a pill
    const catPara = [...(contentCell?.querySelectorAll(':scope > p') || [])]
      .find((p) => p.querySelector('strong') && p.textContent.trim() === p.querySelector('strong').textContent.trim());
    if (catPara && mediaCell) {
      const chip = document.createElement('span');
      chip.className = 'cards-articles-chip';
      chip.textContent = catPara.textContent.trim();
      mediaCell.append(chip);
      catPara.remove();
    }

    // tag the meta line (date · read time)
    const metaPara = contentCell?.querySelector(':scope > p');
    if (metaPara && !metaPara.querySelector('a')) metaPara.classList.add('cards-articles-meta');

    // make the whole card a link to the article
    if (href) {
      row.classList.add('cards-articles-linked');
      row.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        titleLink.click();
      });
    }
  });
}
