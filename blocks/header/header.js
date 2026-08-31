import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

// media query match that indicates mobile/tablet width
const isDesktop = window.matchMedia('(min-width: 900px)');

// default header content used when the nav fragment is empty
const NOTICE = {
  text: "Looking to find a funeral service? We'll help you find the details",
  linkText: 'Upcoming Funerals',
  linkHref: '/funerals/upcoming-funerals',
};

const MENU = [
  { text: 'About', href: '/about', children: [{ text: 'About us', href: '/about' }] },
  { text: 'Funerals', href: '/funerals', children: [{ text: 'Plan a funeral', href: '/funerals/plan-a-funeral-now' }] },
  { text: 'Pre-plan', href: '/pre-plan-a-funeral-now' },
  { text: 'Locations', href: '/locations' },
  { text: 'Pricing', href: '/pricing' },
  { text: 'Guidance', href: '/help-and-guidance', children: [{ text: 'Help and guidance', href: '/help-and-guidance' }] },
];

const TOOLS = {
  contact: { text: 'Contact Us', href: '/contact-us' },
  phone: { text: '1300 946 108', href: 'tel:1300946108' },
};

function closeOnEscape(e) {
  if (e.code === 'Escape') {
    const nav = document.getElementById('nav');
    const navSections = nav.querySelector('.nav-sections');
    if (!navSections) return;
    const navSectionExpanded = navSections.querySelector('[aria-expanded="true"]');
    if (navSectionExpanded && isDesktop.matches) {
      // eslint-disable-next-line no-use-before-define
      toggleAllNavSections(navSections);
      navSectionExpanded.focus();
    } else if (!isDesktop.matches) {
      // eslint-disable-next-line no-use-before-define
      toggleMenu(nav, navSections);
      nav.querySelector('button').focus();
    }
  }
}

function closeOnFocusLost(e) {
  const nav = e.currentTarget;
  if (!nav.contains(e.relatedTarget)) {
    const navSections = nav.querySelector('.nav-sections');
    if (!navSections) return;
    const navSectionExpanded = navSections.querySelector('[aria-expanded="true"]');
    if (navSectionExpanded && isDesktop.matches) {
      // eslint-disable-next-line no-use-before-define
      toggleAllNavSections(navSections, false);
    } else if (!isDesktop.matches) {
      // eslint-disable-next-line no-use-before-define
      toggleMenu(nav, navSections, false);
    }
  }
}

function openOnKeydown(e) {
  const focused = document.activeElement;
  const isNavDrop = focused.className === 'nav-drop';
  if (isNavDrop && (e.code === 'Enter' || e.code === 'Space')) {
    const dropExpanded = focused.getAttribute('aria-expanded') === 'true';
    // eslint-disable-next-line no-use-before-define
    toggleAllNavSections(focused.closest('.nav-sections'));
    focused.setAttribute('aria-expanded', dropExpanded ? 'false' : 'true');
  }
}

function focusNavSection() {
  document.activeElement.addEventListener('keydown', openOnKeydown);
}

/**
 * Toggles all nav sections
 * @param {Element} sections The container element
 * @param {Boolean} expanded Whether the element should be expanded or collapsed
 */
function toggleAllNavSections(sections, expanded = false) {
  if (!sections) return;
  sections.querySelectorAll('.nav-sections .default-content-wrapper > ul > li').forEach((section) => {
    section.setAttribute('aria-expanded', expanded);
  });
}

/**
 * Toggles the entire nav
 * @param {Element} nav The container element
 * @param {Element} navSections The nav sections within the container element
 * @param {*} forceExpanded Optional param to force nav expand behavior when not null
 */
function toggleMenu(nav, navSections, forceExpanded = null) {
  const expanded = forceExpanded !== null ? !forceExpanded : nav.getAttribute('aria-expanded') === 'true';
  const button = nav.querySelector('.nav-hamburger button');
  document.body.style.overflowY = (expanded || isDesktop.matches) ? '' : 'hidden';
  nav.setAttribute('aria-expanded', expanded ? 'false' : 'true');
  toggleAllNavSections(navSections, expanded || isDesktop.matches ? 'false' : 'true');
  button.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  // enable nav dropdown keyboard accessibility
  if (navSections) {
    const navDrops = navSections.querySelectorAll('.nav-drop');
    if (isDesktop.matches) {
      navDrops.forEach((drop) => {
        if (!drop.hasAttribute('tabindex')) {
          drop.setAttribute('tabindex', 0);
          drop.addEventListener('focus', focusNavSection);
        }
      });
    } else {
      navDrops.forEach((drop) => {
        drop.removeAttribute('tabindex');
        drop.removeEventListener('focus', focusNavSection);
      });
    }
  }

  // enable menu collapse on escape keypress
  if (!expanded || isDesktop.matches) {
    // collapse menu on escape press
    window.addEventListener('keydown', closeOnEscape);
    // collapse menu on focus lost
    nav.addEventListener('focusout', closeOnFocusLost);
  } else {
    window.removeEventListener('keydown', closeOnEscape);
    nav.removeEventListener('focusout', closeOnFocusLost);
  }
}

/**
 * Builds the default nav DOM when the nav fragment has no authored content.
 * Mirrors the structure produced by an authored nav fragment: three top-level
 * sections (brand, sections, tools) each wrapped in a `.default-content-wrapper`.
 * @returns {DocumentFragment}
 */
function buildDefaultNav() {
  const frag = document.createDocumentFragment();

  // brand
  const brand = document.createElement('div');
  brand.innerHTML = `<div class="default-content-wrapper">
    <p><a href="/" title="Simplicity Funerals" aria-label="Simplicity Funerals home">
      <img class="nav-logo" src="/icons/logo.svg" alt="Simplicity Funerals" width="180" height="58" loading="eager">
    </a></p>
  </div>`;

  // sections
  const sections = document.createElement('div');
  const items = MENU.map((item) => {
    if (item.children && item.children.length) {
      const subItems = item.children
        .map((c) => `<li><a href="${c.href}">${c.text}</a></li>`)
        .join('');
      return `<li><a href="${item.href}">${item.text}</a><ul>${subItems}</ul></li>`;
    }
    return `<li><a href="${item.href}">${item.text}</a></li>`;
  }).join('');
  sections.innerHTML = `<div class="default-content-wrapper"><ul>${items}</ul></div>`;

  // tools
  const tools = document.createElement('div');
  tools.innerHTML = `<div class="default-content-wrapper">
    <p class="button-container"><a class="button secondary" href="${TOOLS.contact.href}">${TOOLS.contact.text}</a></p>
    <p class="button-container"><a class="button" href="${TOOLS.phone.href}">${TOOLS.phone.text}</a></p>
  </div>`;

  frag.append(brand, sections, tools);
  return frag;
}

/**
 * Builds the top notice strip shown above the nav.
 * @returns {HTMLElement}
 */
function buildNotice() {
  const notice = document.createElement('div');
  notice.className = 'nav-notice';
  notice.innerHTML = `<div class="nav-notice-inner">
    <span class="nav-notice-text">${NOTICE.text}</span>
    <a class="nav-notice-link" href="${NOTICE.linkHref}">${NOTICE.linkText}</a>
  </div>`;
  return notice;
}

/**
 * loads and decorates the header, mainly the nav
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  // load nav as fragment
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);

  // decorate nav DOM
  block.textContent = '';
  const nav = document.createElement('nav');
  nav.id = 'nav';

  // determine whether the fragment has authored content; if not, use defaults
  const hasContent = fragment
    && Array.from(fragment.children).some((child) => child.textContent.trim() || child.querySelector('img'));
  if (hasContent) {
    while (fragment.firstElementChild) nav.append(fragment.firstElementChild);
  } else {
    nav.append(buildDefaultNav());
  }

  const classes = ['brand', 'sections', 'tools'];
  classes.forEach((c, i) => {
    const section = nav.children[i];
    if (section) section.classList.add(`nav-${c}`);
  });

  const navBrand = nav.querySelector('.nav-brand');
  if (navBrand) {
    const brandLink = navBrand.querySelector('.button');
    if (brandLink) {
      brandLink.className = '';
      brandLink.closest('.button-container').className = '';
    }
  }

  const navSections = nav.querySelector('.nav-sections');
  if (navSections) {
    navSections.querySelectorAll(':scope .default-content-wrapper > ul > li').forEach((navSection) => {
      if (navSection.querySelector('ul')) navSection.classList.add('nav-drop');
      navSection.addEventListener('click', () => {
        if (isDesktop.matches) {
          const expanded = navSection.getAttribute('aria-expanded') === 'true';
          toggleAllNavSections(navSections);
          navSection.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        }
      });
    });
  }

  // hamburger for mobile
  const hamburger = document.createElement('div');
  hamburger.classList.add('nav-hamburger');
  hamburger.innerHTML = `<button type="button" aria-controls="nav" aria-label="Open navigation">
      <span class="nav-hamburger-icon"></span>
    </button>`;
  hamburger.addEventListener('click', () => toggleMenu(nav, navSections));
  nav.prepend(hamburger);
  nav.setAttribute('aria-expanded', 'false');
  // prevent mobile nav behavior on window resize
  toggleMenu(nav, navSections, isDesktop.matches);
  isDesktop.addEventListener('change', () => toggleMenu(nav, navSections, isDesktop.matches));

  const navWrapper = document.createElement('div');
  navWrapper.className = 'nav-wrapper';
  navWrapper.append(buildNotice());
  navWrapper.append(nav);
  block.append(navWrapper);
}
