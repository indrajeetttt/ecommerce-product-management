import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

function AdminDashboard({ products, loading, onDeleteProduct, onUpdateProduct }) {
  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const availableProducts = products.filter((product) => product.inStock !== false && Number(product.quantity ?? 1) > 0);
  const outOfStockProducts = products.filter((product) => product.inStock === false || Number(product.quantity ?? 1) <= 0);
  const totalCategories = new Set(products.map((product) => product.category?.trim()).filter(Boolean)).size;
  const recentProducts = useMemo(() => [...products].sort((a, b) => {
    const dateA = a.createdAt ? new Date(a.createdAt).getTime() : NaN;
    const dateB = b.createdAt ? new Date(b.createdAt).getTime() : NaN;
    if (Number.isFinite(dateA) && Number.isFinite(dateB) && dateA !== dateB) return dateB - dateA;
    return Number(b.id) - Number(a.id);
  }).slice(0, 5), [products]);

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    setActionError("");
    setBusyId(product.id);
    try { await onDeleteProduct(product.id); }
    catch { setActionError("Could not delete this product. Check that JSON Server is running."); }
    finally { setBusyId(null); }
  };

  const toggleAvailability = async (product) => {
    setActionError("");
    setBusyId(product.id);
    const available = !(product.inStock !== false && Number(product.quantity ?? 1) > 0);
    try { await onUpdateProduct({ ...product, inStock: available && Number(product.quantity ?? 1) > 0 }); }
    catch { setActionError("Could not update product status. Check that JSON Server is running."); }
    finally { setBusyId(null); }
  };

  return <section className="home admin-dashboard">
    <div className="admin-heading">
      <div><p className="eyebrow">YOUR STORE, AT A GLANCE</p><h2>Admin Dashboard</h2><p>Keep your catalogue fresh and your inventory in control.</p></div>
      <Link className="action-button" to="/admin/products/add">+ Add Product</Link>
    </div>

    {actionError && <p className="form-error dashboard-error" role="alert">{actionError}</p>}
    {loading && products.length === 0 ? <p className="loading-message">Loading dashboard data...</p> : <>
      <section className="dashboard-panel recent-panel recent-panel-first">
        <div className="panel-heading"><div><p className="eyebrow">LATEST UPDATES</p><h3>Recently added products</h3><p>Your newest catalogue additions appear here first.</p></div><span>{products.length} products total</span></div>
        {recentProducts.length ? <div className="recent-products">{recentProducts.map((product) => <article className="recent-product" key={product.id}>
          <img src={product.image} alt={product.name}/><div><strong>{product.name}</strong><span>{product.category || "Uncategorised"} · Added {product.createdAt ? new Date(product.createdAt).toLocaleDateString() : `#${product.id}`}</span></div><strong>₹{Number(product.price).toLocaleString("en-IN")}</strong><Link to={`/admin/products/edit/${product.id}`}>Edit</Link>
        </article>)}</div> : <div className="empty-state"><h3>No products yet</h3><p>Add your first product to get started.</p><Link className="action-button" to="/admin/products/add">Add Product</Link></div>}
      </section>

      <div className="dashboard-stats">
        <article className="stat-card"><span className="stat-icon">▦</span><p>Total Products</p><strong>{products.length}</strong></article>
        <article className="stat-card"><span className="stat-icon">✓</span><p>Available Products</p><strong>{availableProducts.length}</strong></article>
        <article className="stat-card"><span className="stat-icon">!</span><p>Out-of-Stock</p><strong>{outOfStockProducts.length}</strong></article>
        <article className="stat-card"><span className="stat-icon">◫</span><p>Total Categories</p><strong>{totalCategories}</strong></article>
      </div>

      <section className="dashboard-panel">
        <div className="panel-heading"><div><p className="eyebrow">CATALOGUE CONTROLS</p><h3>Manage products</h3><p>Add, edit availability, update details, or remove products.</p></div><span>{products.length} total</span></div>
        {products.length === 0 ? <div className="empty-state"><h3>No products yet</h3><p>Add your first product to get started.</p><Link className="action-button" to="/admin/products/add">Add Product</Link></div> :
          <div className="table-scroll"><table className="admin-table">
            <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Quantity</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{[...products].sort((a, b) => Number(b.id) - Number(a.id)).map((product) => {
              const available = product.inStock !== false && Number(product.quantity ?? 1) > 0;
              return <tr key={product.id}>
                <td><div className="table-product"><img src={product.image} alt=""/><div><strong>{product.name}</strong><small>ID: {product.id}</small></div></div></td>
                <td>{product.category}</td>
                <td>₹{Number(product.price).toLocaleString("en-IN")}</td>
                <td>{product.quantity ?? 0}</td>
                <td><span className={`table-status ${available ? "status-available" : "status-unavailable"}`}>{available ? "Available" : "Unavailable"}</span></td>
                <td><div className="table-actions">
                  <Link to={`/admin/products/edit/${product.id}`}>Edit</Link>
                  <button type="button" onClick={() => toggleAvailability(product)} disabled={busyId === product.id}>{available ? "Mark unavailable" : "Mark available"}</button>
                  <button type="button" className="delete-button" onClick={() => handleDelete(product)} disabled={busyId === product.id}>{busyId === product.id ? "Please wait..." : "Delete"}</button>
                </div></td>
              </tr>;
            })}</tbody>
          </table></div>}
      </section>
    </>}
  </section>;
}
export default AdminDashboard;
