/**
 * loads and decorates the hero-overlay block (blue call-to-action banner)
 *
 * Expected authored structure (single content cell):
 *   - a paragraph with avatar images + an availability line (<strong>)
 *   - a heading (h2)
 *   - a description paragraph
 *   - a `tel:` phone link and a secondary link (e.g. "Contact us")
 *
 * @param {Element} block The hero-overlay block element
 */
export default function decorate(block) {
  const inner = block.querySelector(':scope > div > div') || block.querySelector(':scope > div') || block;

  const content = document.createElement('div');
  content.className = 'hero-overlay-content';

  // availability pill: first paragraph containing images
  const pillSource = [...inner.querySelectorAll(':scope > p')]
    .find((p) => p.querySelector('picture, img'));
  if (pillSource) {
    const pill = document.createElement('div');
    pill.className = 'hero-overlay-pill';

    const avatars = document.createElement('div');
    avatars.className = 'hero-overlay-avatars';
    pillSource.querySelectorAll('picture, img').forEach((el) => {
      avatars.append(el.closest('picture') || el);
    });

    const label = document.createElement('span');
    label.className = 'hero-overlay-pill-label';
    label.textContent = (pillSource.textContent || '').trim();

    pill.append(avatars, label);
    content.append(pill);
  }

  // heading
  const heading = inner.querySelector('h1, h2, h3');
  if (heading) content.append(heading);

  // description (first non-link paragraph that isn't the pill)
  const desc = [...inner.querySelectorAll(':scope > p')]
    .find((p) => p !== pillSource && !p.querySelector('a') && !p.querySelector('picture, img'));
  if (desc) {
    desc.classList.add('hero-overlay-desc');
    content.append(desc);
  }

  // action buttons
  const links = [...inner.querySelectorAll(':scope > p > a')];
  if (links.length) {
    const actions = document.createElement('div');
    actions.className = 'hero-overlay-actions';
    links.forEach((a) => {
      a.classList.add('button');
      const isPhone = a.getAttribute('href')?.startsWith('tel:');
      if (isPhone) {
        a.classList.add('hero-overlay-phone');
        a.href = 'tel:1300945412';
        a.textContent = '1300 945 412';
      } else {
        a.classList.add('secondary', 'hero-overlay-link');
      }
      actions.append(a);
    });
    content.append(actions);
  }

  block.textContent = '';
  block.append(content);
}
