/**
 * loads and decorates the intro block
 *
 * Renders a large centred lead statement with a smaller centred subheading
 * beneath it. Built via auto-blocking from the default text that sits between
 * the hero and the first block on the page.
 *
 * @param {Element} block The intro block element
 */
export default function decorate(block) {
  const lead = block.querySelector('p');
  if (lead) lead.classList.add('intro-lead');

  const sub = block.querySelector('h1, h2, h3');
  if (sub) sub.classList.add('intro-sub');

  // flatten the buildBlock wrapper rows so lead + sub are direct children
  const content = document.createElement('div');
  content.className = 'intro-content';
  [...block.querySelectorAll('.intro-lead, .intro-sub')].forEach((el) => content.append(el));

  block.textContent = '';
  block.append(content);
}
