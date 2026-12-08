"use client";

export type LightboxItem = { src: string; caption: string };
type Listener = (items: LightboxItem[], index: number) => void;

const listeners = new Set<Listener>();

export function openLightbox(items: LightboxItem[], index = 0) {
  listeners.forEach((l) => l(items, index));
}

export function subscribeLightbox(l: Listener) {
  listeners.add(l);
  return () => { listeners.delete(l); };
}
