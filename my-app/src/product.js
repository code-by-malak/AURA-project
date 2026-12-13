export function productKey(product) {
  return JSON.stringify([product.type || "perfume", String(product.id)]);
}
export function volumeOf(product) {
  return String(product.volume || product.size || "").split("·").pop().trim();
}
export function cartKey(product) {
  return JSON.stringify([productKey(product), volumeOf(product).toLowerCase()]);
}
export function normalizeProduct(product, type = product.type || "perfume") {
  const price = Number(product.price);
  return { ...product, type: type === "gift" ? "giftSet" : type,
    name: product.name || product.title || "AURA",
    image: product.image || product.avatar || "/favicon.svg",
    price: Number.isFinite(price) && price >= 0 ? price : 0,
    volume: volumeOf(product),
  };
}
export function readItems(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data.filter(item => item && item.id != null).map(item => ({ ...normalizeProduct(item), quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)) })) : [];
  } catch { return []; }
}
export function saveItems(key, items) {
  try { localStorage.setItem(key, JSON.stringify(items)); } catch { /* storage unavailable */ }
}
