import { useCallback, useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import { createProduct, getProducts, removeProduct, updateProduct } from "./services/productApi";
import "./App.css";

function App() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(localStorage.getItem("ecommerce_admin_token")));
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem("ecommerce_cart") || "[]"); } catch { return []; } });
  useEffect(() => { localStorage.setItem("ecommerce_cart", JSON.stringify(cart)); }, [cart]);
  const addToCart = (product) => { if (product.inStock === false || Number(product.quantity ?? 1) <= 0) return; setCart(current => { const existing = current.find(item => String(item.id) === String(product.id)); if (existing) return current.map(item => String(item.id) === String(product.id) ? { ...item, cartQuantity: Math.min(Number(item.quantity ?? 99), item.cartQuantity + 1) } : item); return [...current, { ...product, cartQuantity: 1 }]; }); };
  const changeCartQuantity = (id, quantity) => setCart(current => current.map(item => String(item.id) === String(id) ? { ...item, cartQuantity: Math.max(1, Math.min(Number(item.quantity ?? 99), quantity)) } : item));
  const removeFromCart = (id) => setCart(current => current.filter(item => String(item.id) !== String(id)));
  const buyNow = (product) => { if (product.inStock === false || Number(product.quantity ?? 1) <= 0) return; setCart([{ ...product, cartQuantity: 1 }]); navigate("/checkout"); };
  const placeOrder = () => { setCart([]); localStorage.removeItem("ecommerce_cart"); };

  const refreshProducts = useCallback(async () => {
    setLoading(true);
    setApiError("");
    try {
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      setApiError("Could not load products. Start JSON Server in the project folder using: npm run server");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refreshProducts(); }, [refreshProducts]);

  const addProduct = async (product) => {
    const created = await createProduct({ ...product, createdAt: product.createdAt || new Date().toISOString() });
    await refreshProducts();
    return created;
  };

  const saveProduct = async (product) => {
    const updated = await updateProduct(product.id, product);
    await refreshProducts();
    return updated;
  };

  const deleteProduct = async (id) => {
    await removeProduct(id);
    await refreshProducts();
  };

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    localStorage.removeItem("ecommerce_admin_token");
    localStorage.removeItem("ecommerce_admin_user");
    setIsAuthenticated(false);
  };

  return (
    <div className="app">
      <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} cartCount={cart.reduce((sum, item) => sum + item.cartQuantity, 0)} />
      <main>
        {apiError && <div className="global-api-error" role="alert">{apiError} <button type="button" onClick={refreshProducts}>Retry</button></div>}
        <Routes>
          <Route path="/" element={<Home products={products} loading={loading} onAddToCart={addToCart} onBuyNow={buyNow} />} />
          <Route path="/products" element={<Products products={products} loading={loading} onAddToCart={addToCart} onBuyNow={buyNow} />} />
          <Route path="/products/:id" element={<ProductDetails products={products} isAuthenticated={isAuthenticated} loading={loading} onAddToCart={addToCart} onBuyNow={buyNow} />} />
          <Route path="/cart" element={<Cart cart={cart} onChangeQuantity={changeCartQuantity} onRemove={removeFromCart} onBuyNow={() => navigate("/checkout")} />} />
          <Route path="/checkout" element={<Checkout cart={cart} onPlaceOrder={placeOrder} />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/login" element={isAuthenticated ? <Navigate to="/admin" replace /> : <Login onLogin={handleLogin} />} />
          <Route path="/admin" element={<ProtectedRoute isAuthenticated={isAuthenticated}><AdminDashboard products={products} loading={loading} onDeleteProduct={deleteProduct} onUpdateProduct={saveProduct} /></ProtectedRoute>} />
          <Route path="/admin/products/add" element={<ProtectedRoute isAuthenticated={isAuthenticated}><AddProduct onAddProduct={addProduct} /></ProtectedRoute>} />
          <Route path="/admin/products/edit/:id" element={<ProtectedRoute isAuthenticated={isAuthenticated}><EditProduct products={products} onUpdateProduct={saveProduct} /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
