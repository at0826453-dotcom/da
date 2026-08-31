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
 * When the content cell contains a list of location links (e.g.
 * "New South Wales NSW 27 Locations"), it is rendered as a panel of
 * location cards (pin icon + name + count + arrow) — the "locations" look.
 *
 * @param {Element} block The columns-media block element
 */

/**
 * Transforms a list of location links into a panel of location cards.
 * @param {HTMLUListElement} list The source list
 * @returns {HTMLElement} the locations panel
 */
function buildLocationsPanel(list) {
  const panel = document.createElement('div');
  panel.className = 'columns-media-locations';

  [...list.querySelectorAll(':scope > li')].forEach((li) => {
    const link = li.querySelector('a');
    if (!link) return;

    const label = link.textContent.trim();
    // split "Australian Capital Territory ACT 1 Location" → name + count
    const match = label.match(/^(.*?)\s+[A-Za-z]{2,3}\s+(\d+\s+Locations?)$/)
      || label.match(/^(.*?)\s+(\d+\s+Locations?)$/);
    const name = match ? match[1].trim() : label;
    const count = match ? match[2].trim() : '';

    const card = document.createElement('a');
    card.className = 'columns-media-location';
    card.href = link.getAttribute('href');
    card.innerHTML = `
      <span class="columns-media-location-pin" aria-hidden="true"></span>
      <span class="columns-media-location-text">
        <span class="columns-media-location-name">${name}</span>
        ${count ? `<span class="columns-media-location-count">${count}</span>` : ''}
      </span>
      <span class="columns-media-location-arrow" aria-hidden="true"></span>`;
    panel.append(card);
  });

  return panel;
}

export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const cells = [...row.children];

  cells.forEach((cell) => {
    const pic = cell.querySelector('picture');
    const isMedia = pic && cell.textContent.trim() === '';
    cell.classList.add(isMedia ? 'columns-media-visual' : 'columns-media-content');

    if (isMedia) return;

    // locations variant: a list of location links → cards panel
    const list = cell.querySelector(':scope > ul');
    const isLocations = list
      && [...list.querySelectorAll(':scope > li')].every((li) => li.querySelector('a'));
    if (isLocations) {
      cell.classList.add('columns-media-has-locations');
      const panel = buildLocationsPanel(list);
      list.replaceWith(panel);
    }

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
          // the locations CTA gets a map pin and a filled treatment
          if (isLocations) a.classList.add('columns-media-find');
        }
        actions.append(a);
        p.remove();
      });
      // place the CTA above the locations panel for the locations variant
      if (isLocations) cell.prepend(actions);
      else cell.append(actions);
    }
  });
}
