export interface ImageRef {
  url: string;
  publicId: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string | null;
  categoryId: string | null;
  categorySlug: string | null;
  description: string;
  startingPrice: number;
  minOrder: number;
  estimatedDays: number;
  images: ImageRef[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: ImageRef | null;
  productCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryPayload {
  name?: string;
  description?: string;
  image?: ImageRef | null;
}

export interface ProductPayload {
  name?: string;
  category?: string;
  description?: string;
  startingPrice?: number;
  minOrder?: number;
  estimatedDays?: number;
  images?: ImageRef[];
  isActive?: boolean;
}

export interface Address {
  _id: string;
  label: string;
  recipientName: string;
  phone?: string;
  province: string;
  city: string;
  district: string;
  village: string;
  postalCode: string;
  street: string;
  isDefault: boolean;
}

export interface AddressPayload {
  label?: string;
  recipientName?: string;
  phone?: string;
  province?: string;
  city?: string;
  district?: string;
  village?: string;
  postalCode?: string;
  street?: string;
  isDefault?: boolean;
}

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
}

export interface ApiItemResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface ApiMessageResponse {
  success: boolean;
  message: string;
}
