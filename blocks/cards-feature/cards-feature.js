/**
 * loads and decorates the cards-feature block
 *
 * Expected authored structure (one row per card, two cells):
 *   cell 1: media (picture)
 *   cell 2: content — h3 (title), description paragraph(s), and a link paragraph
 *
 * Renders each card as an image on top with a white content panel below
 * containing the title, description and a circular arrow call-to-action link.
 *
 * @param {Element} block The cards-feature block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('cards-feature-card');
    const cells = [...row.children];

    cells.forEach((cell) => {
      const pic = cell.querySelector('picture');
      const isMedia = pic && cell.textContent.trim() === '';
      cell.classList.add(isMedia ? 'cards-feature-visual' : 'cards-feature-content');
    });

    const content = row.querySelector('.cards-feature-content');
    if (!content) return;

    // turn the trailing link paragraph into a circular-arrow CTA
    const linkPara = [...content.querySelectorAll(':scope > p')]
      .reverse()
      .find((p) => p.childElementCount === 1
        && p.firstElementChild.tagName === 'A'
        && p.textContent.trim() === p.firstElementChild.textContent.trim());

    if (linkPara) {
      const a = linkPara.firstElementChild;
      a.classList.add('cards-feature-cta');
      const label = a.textContent.trim();
      a.innerHTML = `<span class="cards-feature-cta-icon" aria-hidden="true"></span><span>${label}</span>`;
    }
  });
}
