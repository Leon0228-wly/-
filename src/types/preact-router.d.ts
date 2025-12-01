/// <reference types="preact" />

declare module 'preact-router' {
  import type { HTMLAttributes, ComponentType } from 'preact';
  
  export interface LinkProps extends HTMLAttributes<HTMLAnchorElement> {
    href: string;
    activeClassName?: string;
    inactiveClassName?: string;
    exact?: boolean;
  }

  export const Link: ComponentType<LinkProps>;

  export interface RouterProps {
    onChange?: (e: any) => void;
    onError?: (e: any) => void;
    url?: string;
  }

  export const Router: ComponentType<RouterProps>;

  export function route(url: string, replace?: boolean): void;
  export function location(): any;
  export function urlFor(path: string, params?: any): string;
}