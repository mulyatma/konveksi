import { createContext, useContext } from "react";
import type {
  Category,
  CategoryPayload,
  ImageRef,
  Product,
  ProductPayload,
} from "../types";
import type { UploadFolder } from "../lib/api";

export interface CatalogContextType {
  products: Product[];
  categories: Category[];
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  addProduct: (payload: ProductPayload) => Promise<void>;
  updateProduct: (id: string, payload: ProductPayload) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addCategory: (payload: CategoryPayload) => Promise<void>;
  updateCategory: (id: string, payload: CategoryPayload) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  uploadImage: (file: File, folder: UploadFolder) => Promise<ImageRef>;
}

export const CatalogContext = createContext<CatalogContextType | undefined>(
  undefined,
);

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used within CatalogProvider");
  return ctx;
}
