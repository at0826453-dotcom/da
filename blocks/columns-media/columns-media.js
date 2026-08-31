/**
 * loads and decorates the columns-media block
 *
 * Expected authored structure (one row, two cells):
 *   cell 1: media (picture)
 *   cell 2: content — heading(s), paragraph(s) and link paragraphs (buttons)
 *
 * The block renders the media on one side and the content on the other.
 * Add the `media-right` variant to place the image after the content.
 *
 * @param {Element} block The columns-media block element
 */
export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const cells = [...row.children];

  cells.forEach((cell) => {
    const pic = cell.querySelector('picture');
    const isMedia = pic && cell.textContent.trim() === '';
    cell.classList.add(isMedia ? 'columns-media-visual' : 'columns-media-content');

    if (isMedia) return;

    // turn trailing link paragraphs into buttons
    const linkParas = [...cell.querySelectorAll(':scope > p')]
      .filter((p) => p.childElementCount === 1 && p.firstElementChild.tagName === 'A' && p.textContent.trim() === p.firstElementChild.textContent.trim());

    if (linkParas.length) {
      const actions = document.createElement('div');
      actions.className = 'columns-media-actions';
      linkParas.forEach((p) => {
        const a = p.firstElementChild;
        a.classList.add('button');
        const isPhone = a.getAttribute('href')?.startsWith('tel:');
        if (isPhone) {
          a.classList.add('columns-media-phone');
          // normalise to the canonical contact number
          a.href = 'tel:1300945923';
          a.textContent = '1300 945 923';
        } else {
          a.classList.add('secondary');
        }
        actions.append(a);
        p.remove();
      });
      cell.append(actions);
    }
  });
}
