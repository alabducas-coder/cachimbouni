export const formatNumber = (value: number) =>
  new Intl.NumberFormat("es-PE").format(value);

export const slugify = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const classNames = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

export const readingMinutes = (text: string, wpm = 180) =>
  Math.max(1, Math.round(text.split(/\s+/).length / wpm));
