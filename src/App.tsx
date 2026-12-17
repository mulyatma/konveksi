import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthProvider";
import { CatalogProvider } from "./context/CatalogProvider";
import Layout from "./layouts/Layout";
import AdminLayout from "./layouts/AdminLayout";
import AdminRoute from "./components/AdminRoute";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import DashboardPage from "./pages/admin/DashboardPage";
import ProductsAdminPage from "./pages/admin/ProductsAdminPage";
import CategoriesAdminPage from "./pages/admin/CategoriesAdminPage";
import OrdersAdminPage from "./pages/admin/OrdersAdminPage";
import AdminsPage from "./pages/admin/AdminsPage";

function App() {
  return (
    <AuthProvider>
      <CatalogProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="produk" element={<ProductsPage />} />
              <Route path="keranjang" element={<CartPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route path="register" element={<RegisterPage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="profil" element={<ProfilePage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>

            <Route path="admin" element={<AdminRoute />}>
              <Route element={<AdminLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="produk" element={<ProductsAdminPage />} />
                <Route path="kategori" element={<CategoriesAdminPage />} />
                <Route path="pesanan" element={<OrdersAdminPage />} />
                <Route path="akun" element={<AdminsPage />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
      </CatalogProvider>
    </AuthProvider>
  );
}

export default App;
