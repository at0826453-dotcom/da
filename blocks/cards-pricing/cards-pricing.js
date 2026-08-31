/**
 * loads and decorates the cards-pricing block
 *
 * Expected authored structure (one row per card):
 *   cell: h3 (title), paragraph(s) (description), and link paragraphs:
 *         a primary "Explore pricing" link and a `tel:` phone link.
 *
 * Renders each card with a dove icon, title, description and two buttons
 * (a filled primary action and an outlined phone button).
 *
 * @param {Element} block The cards-pricing block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    const card = row.querySelector(':scope > div') || row;
    card.classList.add('cards-pricing-card');

    // decorative dove icon at the top of the card
    const icon = document.createElement('span');
    icon.className = 'cards-pricing-icon';
    icon.setAttribute('aria-hidden', 'true');
    card.prepend(icon);

    // style the link paragraphs as buttons
    const linkParas = [...card.querySelectorAll(':scope > p')]
      .filter((p) => p.childElementCount === 1
        && p.firstElementChild.tagName === 'A'
        && p.textContent.trim() === p.firstElementChild.textContent.trim());

    if (linkParas.length) {
      const actions = document.createElement('div');
      actions.className = 'cards-pricing-actions';
      linkParas.forEach((p) => {
        const a = p.firstElementChild;
        a.classList.add('button');
        const isPhone = a.getAttribute('href')?.startsWith('tel:');
        if (isPhone) {
          a.classList.add('cards-pricing-phone', 'secondary');
          // normalise to the canonical contact number
          a.href = 'tel:1300945923';
          a.textContent = '1300 945 923';
        }
        actions.append(a);
        p.remove();
      });
      card.append(actions);
    }
  });
}
