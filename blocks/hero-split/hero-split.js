/**
 * loads and decorates the hero-split block
 *
 * Expected authored structure (two rows):
 *   row 1: background image (picture)
 *   row 2: content — a paragraph with avatar images + a "families" line,
 *          an h1 heading, then one or more link paragraphs (buttons)
 *
 * @param {Element} block The hero-split block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const [mediaRow, contentRow] = rows;

  // --- background media ---
  const bgPicture = mediaRow?.querySelector('picture');
  if (bgPicture) {
    const media = document.createElement('div');
    media.className = 'hero-split-media';
    media.append(bgPicture);
    block.prepend(media);
  }
  if (mediaRow) mediaRow.remove();

  // --- content ---
  const content = document.createElement('div');
  content.className = 'hero-split-content';

  if (contentRow) {
    const inner = contentRow.querySelector(':scope > div') || contentRow;

    // avatar / social-proof pill: first paragraph that contains images
    const pillSource = [...inner.querySelectorAll(':scope > p')]
      .find((p) => p.querySelector('picture, img'));
    if (pillSource) {
      const pill = document.createElement('div');
      pill.className = 'hero-split-pill';

      const avatars = document.createElement('div');
      avatars.className = 'hero-split-avatars';
      pillSource.querySelectorAll('picture, img').forEach((el) => {
        const pic = el.closest('picture') || el;
        avatars.append(pic);
      });

      const label = document.createElement('span');
      label.className = 'hero-split-pill-label';
      label.textContent = (pillSource.textContent || '').trim();

      pill.append(avatars, label);
      content.append(pill);
    }

    // heading
    const heading = inner.querySelector('h1, h2');
    if (heading) content.append(heading);

    // buttons — each remaining link paragraph
    const links = [...inner.querySelectorAll(':scope > p > a')];
    if (links.length) {
      const actions = document.createElement('div');
      actions.className = 'hero-split-actions';
      links.forEach((a, i) => {
        // prefer the concise title attribute as the label when available
        const label = (a.getAttribute('title') || a.textContent || '').trim();
        a.textContent = label;
        a.classList.add('button');
        const isPhone = a.getAttribute('href')?.startsWith('tel:');
        if (isPhone || i > 0) a.classList.add('secondary');
        if (isPhone) {
          a.classList.add('hero-split-phone');
          // normalise to the canonical contact number
          a.href = 'tel:1300945923';
          a.textContent = '1300 945 923';
        }
        actions.append(a);
      });
      content.append(actions);
    }
  }

  if (contentRow) contentRow.remove();
  block.append(content);

  // --- trust badge (bottom-right) ---
  const badge = document.createElement('div');
  badge.className = 'hero-split-badge';
  badge.innerHTML = '<span class="hero-split-badge-icon"></span><span>Serving families for over 45 years</span>';
  block.append(badge);
}
