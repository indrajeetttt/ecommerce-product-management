const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/products";

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const message = await response.text().catch(() => "");
    throw new Error(message || `Request failed (${response.status})`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const getProducts = () => request(API_URL);
export const createProduct = (product) => request(API_URL, {
  method: "POST",
  body: JSON.stringify(product),
});
export const updateProduct = (id, product) => request(`${API_URL}/${id}`, {
  method: "PUT",
  body: JSON.stringify(product),
});
export const removeProduct = (id) => request(`${API_URL}/${id}`, { method: "DELETE" });
