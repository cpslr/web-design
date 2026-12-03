// Storage Module - LocalStorage Wrapper
export const STORAGE_KEY = "coffee_cart";

export function getCart() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error("Cart error:", e);
        return [];
    }
}

export function saveCart(items) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        return true;
    } catch (e) {
        console.error("Save error:", e);
        return false;
    }
}

export function clearCart() {
    localStorage.removeItem(STORAGE_KEY);
}
