import type { HTMLAttributes } from 'preact';

export interface LinkProps extends HTMLAttributes<HTMLAnchorElement> {
  href: string;
  activeClassName?: string;
  inactiveClassName?: string;
  exact?: boolean;
}