import { createElement as element } from 'react';

export function WebsiteLayout({
  name, homeHref = '/', logoSrc, navigation, actions, footer, children, theme,
}) {
  return element('div', { className: 'website-layout', style: theme },
    element('a', { className: 'website-layout__skip', href: '#website-content' }, 'Zum Inhalt'),
    element('header', { className: 'website-layout__header' },
      element('div', { className: 'website-layout__bar' },
        element('a', { className: 'website-layout__brand', href: homeHref },
          logoSrc && element('img', { src: logoSrc, alt: '', width: 32, height: 32 }),
          name,
        ),
        element('nav', { className: 'website-layout__nav', 'aria-label': 'Hauptnavigation' },
          navigation.map(({ href, label, active, icon, onClick }) =>
            element('a', { key: href, href, onClick, 'aria-current': active ? 'page' : undefined },
              icon, label,
            ),
          ),
        ),
        actions && element('div', { className: 'website-layout__actions' }, actions),
      ),
    ),
    element('main', { id: 'website-content', tabIndex: -1, className: 'website-layout__content' }, children),
    element('footer', { className: 'website-layout__footer' }, footer ?? name),
  );
}
