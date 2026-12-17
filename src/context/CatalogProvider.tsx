import { useCallback, useEffect, useState, type ReactNode } from "react";
import type {
  Category,
  CategoryPayload,
  ImageRef,
  Product,
  ProductPayload,
} from "../types";
import { CatalogContext } from "./catalogContext";
import { useAuth } from "./authContext";
import * as api from "../lib/api";
import type { UploadFolder } from "../lib/api";

export function CatalogProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(
    (admin: boolean) =>
      Promise.all([
        api.fetchCategories(),
        admin ? api.fetchAllProducts() : api.fetchProducts(),
      ])
        .then(([catRes, prodRes]) => {
          setCategories(catRes.data ?? []);
          setProducts(prodRes.data ?? []);
          setError("");
        })
        .catch((err) => {
          const message =
            err instanceof api.ApiError
              ? err.message
              : "Gagal memuat data dari server.";
          setError(message);
        })
        .finally(() => setLoading(false)),
    [],
  );

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      api.fetchCategories(),
      isAdmin ? api.fetchAllProducts() : api.fetchProducts(),
    ])
      .then(([catRes, prodRes]) => {
        if (cancelled) return;
        setCategories(catRes.data ?? []);
        setProducts(prodRes.data ?? []);
        setError("");
      })
      .catch((err) => {
        if (cancelled) return;
        const message =
          err instanceof api.ApiError
            ? err.message
            : "Gagal memuat data dari server.";
        setError(message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isAdmin]);

  const refresh = useCallback(() => load(isAdmin), [load, isAdmin]);

  const addProduct = async (payload: ProductPayload) => {
    await api.createProduct(payload);
    await refresh();
  };

  const updateProduct = async (id: string, payload: ProductPayload) => {
    await api.updateProduct(id, payload);
    await refresh();
  };

  const removeProduct = async (id: string) => {
    await api.deleteProduct(id);
    await refresh();
  };

  const addCategory = async (payload: CategoryPayload) => {
    await api.createCategory(payload);
    await refresh();
  };

  const updateCategory = async (id: string, payload: CategoryPayload) => {
    await api.updateCategory(id, payload);
    await refresh();
  };

  const removeCategory = async (id: string) => {
    await api.deleteCategory(id);
    await refresh();
  };

  const uploadImage = async (
    file: File,
    folder: UploadFolder,
  ): Promise<ImageRef> => {
    const res = await api.uploadImage(file, folder);
    return res.data;
  };

  return (
    <CatalogContext.Provider
      value={{
        products,
        categories,
        loading,
        error,
        refresh,
        addProduct,
        updateProduct,
        deleteProduct: removeProduct,
        addCategory,
        updateCategory,
        deleteCategory: removeCategory,
        uploadImage,
      }}
    >
      {children}
    </CatalogContext.Provider>
  );
}
