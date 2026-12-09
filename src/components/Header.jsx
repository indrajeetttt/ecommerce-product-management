import { NavLink, useNavigate } from "react-router-dom";

function Header({ isAuthenticated, onLogout, cartCount = 0 }) {
  const navigate = useNavigate();
  const logout = () => {
    onLogout();
    navigate("/", { replace: true });
  };

  return (
    <header className={`site-header ${isAuthenticated ? "admin-site-header" : "customer-site-header"}`}>
      <NavLink
        className="brand-link"
        to={isAuthenticated ? "/admin" : "/"}
        aria-label={isAuthenticated ? "Admin dashboard" : "E-Commerce Portal home"}
      >
        <span className="brand-mark" aria-hidden="true">✳</span>
        <span>{isAuthenticated ? "Store Admin" : "E-Commerce Portal"}</span>
      </NavLink>

      {isAuthenticated ? (
        <nav aria-label="Admin navigation" className="admin-nav">
          <NavLink to="/admin" end>Dashboard</NavLink>
          <NavLink to="/admin/products/add">Add Product</NavLink>
          <button type="button" className="nav-logout" onClick={logout}>Logout</button>
        </nav>
      ) : (
        <nav aria-label="Main navigation" className="customer-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink className="cart-nav" to="/cart">
            Cart <span className="cart-count">{cartCount}</span>
          </NavLink>
          <NavLink className="nav-login" to="/login">Admin Login</NavLink>
        </nav>
      )}
    </header>
  );
}

export default Header;
