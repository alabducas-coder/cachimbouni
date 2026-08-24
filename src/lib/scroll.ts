export const getDocumentProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (max <= 0) return 1;
  return window.scrollY / max;
};

export const sectionProgress = (node: HTMLElement) => {
  const rect = node.getBoundingClientRect();
  const total = rect.height - window.innerHeight;
  if (total <= 0) return 1;
  return Math.min(1, Math.max(0, -rect.top / total));
};

export const viewportRatio = (node: HTMLElement) => {
  const rect = node.getBoundingClientRect();
  const center = rect.top + rect.height / 2;
  const mid = window.innerHeight / 2;
  return 1 - Math.min(1, Math.abs(center - mid) / window.innerHeight);
};
