import type { CSSProperties, MouseEventHandler, ReactElement, ReactNode } from 'react';

export interface NavigationItem {
  href: string;
  label: string;
  active?: boolean;
  icon?: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export interface WebsiteLayoutProps {
  name: string;
  homeHref?: string;
  logoSrc?: string;
  navigation: readonly NavigationItem[];
  actions?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  theme?: CSSProperties & Record<`--website-${string}`, string | number>;
}

export function WebsiteLayout(props: WebsiteLayoutProps): ReactElement;
