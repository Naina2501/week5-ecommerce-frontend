import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

const PRODUCTS_CACHE_KEY = "shopora_products_cache";
const CACHE_TIME = 10 * 60 * 1000; // 10 minutes

export const getProducts = async () => {
  // Check cache first
  try {
    const cached = localStorage.getItem(
      PRODUCTS_CACHE_KEY
    );

    if (cached) {
      const parsed = JSON.parse(cached);

      const isFresh =
        Date.now() - parsed.timestamp <
        CACHE_TIME;

      if (
        isFresh &&
        Array.isArray(parsed.products)
      ) {
        return parsed.products;
      }
    }
  } catch (error) {
    console.warn(
      "Product cache could not be read."
    );
  }

  // Fetch only the products needed by the catalog
  const response = await api.get(
    "/products?limit=30"
  );

  const products =
    response.data.products || [];

  // Save cache
  try {
    localStorage.setItem(
      PRODUCTS_CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        products,
      })
    );
  } catch (error) {
    console.warn(
      "Product cache could not be saved."
    );
  }

  return products;
};

export const getProductById = async (id) => {
  const response = await api.get(
    `/products/${id}`
  );

  return response.data;
};

export default api;