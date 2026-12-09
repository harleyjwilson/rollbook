export { cn } from 'cn';

/** Adds an optional DOM ref for a bindable element. */
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };
