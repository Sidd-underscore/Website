export function cssVariable(name) {
  const rootStyle = getComputedStyle(document.documentElement);
  return rootStyle.getPropertyValue(name).trim();
}
