import clsx, { type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
