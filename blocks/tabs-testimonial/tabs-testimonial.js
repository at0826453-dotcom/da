/**
 * loads and decorates the tabs-testimonial block (reviews carousel)
 *
 * Expected authored structure (one row per review):
 *   cell 1: reviewer initials / short label
 *   cell 2: content — a blockquote (headline), body paragraph(s),
 *           and a final paragraph of `<strong>Name</strong> Date`
 *
 * Renders a leading blue summary card followed by a scrollable row of
 * review cards, with prev/next navigation arrows.
 *
 * @param {Element} block The tabs-testimonial block element
 */

const STARS = (n = 5) => `<span class="tabs-testimonial-stars" aria-label="${n} out of 5 stars">${'★'.repeat(n)}</span>`;

const GOOGLE_BADGE = `<span class="tabs-testimonial-source-badge">
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.6z"/><path fill="#34A853" d="M12 24c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3C3.7 21.4 7.5 24 12 24z"/><path fill="#FBBC05" d="M5.6 14.7a7.2 7.2 0 0 1 0-4.6v-3H1.8a12 12 0 0 0 0 10.6l3.8-3z"/><path fill="#EA4335" d="M12 4.8c1.7 0 3.2.6 4.4 1.7l3.3-3.3C17.7 1.2 15.1 0 12 0 7.5 0 3.7 2.6 1.8 6.4l3.8 3C6.5 6.8 9 4.8 12 4.8z"/></svg>
  Google Local
</span>`;

function buildSummaryCard() {
  const card = document.createElement('div');
  card.className = 'tabs-testimonial-summary';
  card.innerHTML = `
    <p class="tabs-testimonial-summary-title">Excellent</p>
    ${STARS(5)}
    <p class="tabs-testimonial-summary-avg"><strong>4.71</strong> average</p>
    <p class="tabs-testimonial-summary-count"><strong>1,268</strong> reviews</p>
    <p class="tabs-testimonial-summary-brand">★ REVIEWS<span>.io</span></p>
  `;
  return card;
}

export default function decorate(block) {
  const rows = [...block.children];

  const track = document.createElement('div');
  track.className = 'tabs-testimonial-track';

  // leading blue summary card
  track.append(buildSummaryCard());

  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  rows.forEach((row) => {
    const cells = [...row.children];
    const contentCell = cells[cells.length - 1];
    if (!contentCell) return;

    const headline = contentCell.querySelector('blockquote');
    const headlineText = headline ? headline.textContent.trim() : '';

    const paras = [...contentCell.querySelectorAll(':scope > p')];
    // the meta paragraph carries the reviewer name (a <strong>) and the date
    const metaPara = paras.find((p) => p.querySelector('strong'));
    const strong = metaPara ? metaPara.querySelector('strong') : null;
    const name = strong ? strong.textContent.trim() : '';

    // the date is the text that follows the name within the meta paragraph
    let date = '';
    if (strong) {
      let node = strong.nextSibling;
      while (node) {
        date += node.textContent;
        node = node.nextSibling;
      }
      date = date.trim();
    }

    // body text: the non-meta paragraphs, or (when the source merges everything
    // into one paragraph) the meta paragraph's text before the name
    let bodyText = paras
      .filter((p) => p !== metaPara)
      .map((p) => p.textContent.trim())
      .filter(Boolean)
      .join(' ');

    if (!bodyText && metaPara) {
      let pre = '';
      // eslint-disable-next-line no-restricted-syntax
      for (const node of metaPara.childNodes) {
        if (node === strong) break;
        pre += node.textContent;
      }
      bodyText = pre.trim();
    }

    // drop a leading duplicate of the headline so the copy reads once
    if (headlineText && bodyText.startsWith(headlineText)) {
      bodyText = bodyText.slice(headlineText.length).trim();
    }
    // present the review as one flowing block: headline sentence + continuation
    const review = [headlineText, bodyText].filter(Boolean).join(' ');

    const card = document.createElement('div');
    card.className = 'tabs-testimonial-card';
    card.innerHTML = `
      <p class="tabs-testimonial-name">${esc(name)}</p>
      ${STARS(5)}
      <p class="tabs-testimonial-source">${GOOGLE_BADGE}</p>
      <p class="tabs-testimonial-body">${esc(review)}</p>
      <p class="tabs-testimonial-attribution">Source: Google Local</p>
      ${date ? `<p class="tabs-testimonial-date">${esc(date)}</p>` : ''}
    `;
    track.append(card);
  });

  // navigation arrows
  const makeArrow = (dir) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tabs-testimonial-arrow tabs-testimonial-arrow-${dir}`;
    btn.setAttribute('aria-label', dir === 'prev' ? 'Previous reviews' : 'Next reviews');
    btn.innerHTML = dir === 'prev' ? '‹' : '›';
    btn.addEventListener('click', () => {
      const amount = Math.round(track.clientWidth * 0.8) * (dir === 'prev' ? -1 : 1);
      track.scrollBy({ left: amount, behavior: 'smooth' });
    });
    return btn;
  };

  block.textContent = '';
  const viewport = document.createElement('div');
  viewport.className = 'tabs-testimonial-viewport';
  viewport.append(track);

  block.append(makeArrow('prev'), viewport, makeArrow('next'));
}
