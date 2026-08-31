import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

// footer link columns
const COLUMNS = [
  {
    title: 'Funerals',
    links: [
      { text: 'Plan a funeral now', href: '/funerals/plan-a-funeral-now' },
      { text: 'Pre-plan a funeral', href: '/pre-plan-a-funeral-now' },
      { text: 'Upcoming funerals', href: '/funerals/upcoming-funerals' },
      { text: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Useful links',
    links: [
      { text: 'FAQs', href: '/faqs' },
      { text: 'Careers', href: '/careers' },
      { text: 'Customer feedback', href: '/customer-feedback' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { text: 'Privacy policy', href: '/privacy-policy' },
      { text: 'Terms & conditions', href: '/terms-and-conditions' },
    ],
  },
];

const PAYMENT = {
  title: 'Need to pay an account?',
  text: "If you're ready to pay for a service you can pay your account online.",
  cta: { text: 'Make a payment', href: '/make-a-payment' },
};

const SOCIAL = [
  { name: 'Facebook', href: 'https://www.facebook.com/', icon: '/icons/facebook.svg' },
  { name: 'YouTube', href: 'https://www.youtube.com/', icon: '/icons/youtube.svg' },
];

const ABN = 'ABN 22 060 060 031';
const COPYRIGHT = '© 2026 InvoCare Australia Pty Ltd. All rights reserved.';

/**
 * Builds the branded Simplicity footer design.
 * @returns {HTMLElement}
 */
function buildFooterDesign() {
  const design = document.createElement('div');
  design.className = 'footer-design';

  const columnsHtml = COLUMNS.map((col) => `
    <div class="footer-col">
      <h3 class="footer-col-title">${col.title}</h3>
      <ul>
        ${col.links.map((l) => `<li><a href="${l.href}">${l.text}</a></li>`).join('')}
      </ul>
    </div>`).join('');

  const socialHtml = SOCIAL.map((s) => `
    <a class="footer-social-link" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}">
      <span class="footer-social-icon" style="--footer-social-icon: url('${s.icon}')"></span>
      <span>${s.name}</span>
    </a>`).join('');

  design.innerHTML = `
    <div class="footer-brand">
      <a href="/" aria-label="Simplicity Funerals home">
        <img class="footer-logo" src="/icons/logo.svg" alt="Simplicity Funerals" width="200" height="64" loading="lazy">
      </a>
    </div>

    <div class="footer-invocare">
      <span class="footer-invocare-pre">Proudly part of</span>
      <span class="footer-invocare-brand">
        <span class="footer-invocare-mark" aria-hidden="true"></span>InvoCare
      </span>
      <span class="footer-invocare-tag">Australia's leading provider of funeral services</span>
    </div>

    <div class="footer-columns">
      ${columnsHtml}
      <div class="footer-col footer-payment">
        <h3 class="footer-col-title">${PAYMENT.title}</h3>
        <p>${PAYMENT.text}</p>
        <a class="footer-payment-btn" href="${PAYMENT.cta.href}">${PAYMENT.cta.text}</a>
      </div>
    </div>

    <div class="footer-abn">${ABN}</div>

    <div class="footer-bottom">
      <p class="footer-copyright">${COPYRIGHT}</p>
      <div class="footer-social">${socialHtml}</div>
    </div>`;

  return design;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  // append the branded Simplicity design after any authored content
  footer.append(buildFooterDesign());

  block.append(footer);
}
