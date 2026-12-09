import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function EditProduct({ products, loading, onUpdateProduct }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => String(item.id) === id);
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (product) setForm({
      name: product.name || "", description: product.description || "", category: product.category || "",
      price: String(product.price ?? ""), quantity: String(product.quantity ?? 0), image: product.image || "",
      inStock: product.inStock === false ? "false" : "true",
    });
  }, [product]);

  if (loading && !product) return <section className="home"><p className="loading-message">Loading product...</p></section>;
  if (!product || !form) return <section className="home"><h2>Product not found</h2><Link className="action-button" to="/admin">Back to dashboard</Link></section>;
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!form.name.trim() || !form.description.trim() || !form.category.trim() || !form.price.trim() || !form.image.trim()) { setError("Please complete all required fields."); return; }
    if (!Number.isFinite(Number(form.price)) || Number(form.price) <= 0) { setError("Price must be greater than zero."); return; }
    if (form.quantity.trim() === "" || !Number.isInteger(Number(form.quantity)) || Number(form.quantity) < 0) { setError("Quantity must be a whole number of zero or more."); return; }
    try { const url = new URL(form.image); if (!["http:", "https:"].includes(url.protocol)) throw new Error(); }
    catch { setError("Enter a valid HTTP or HTTPS image URL."); return; }

    setSaving(true);
    try {
      await onUpdateProduct({ ...product, ...form, price: Number(form.price), quantity: Number(form.quantity), inStock: form.inStock === "true" && Number(form.quantity) > 0 });
      navigate("/admin", { replace: true });
    } catch {
      setError("Could not update the product. Check that JSON Server is running, then try again.");
    } finally { setSaving(false); }
  };

  return <section className="home form-page">
    <p className="eyebrow">ADMINISTRATION</p><h2>Edit Product</h2>
    <form className="product-form" onSubmit={submit}>
      <label>Product Name *<input name="name" value={form.name} onChange={change} required /></label>
      <label>Description *<textarea name="description" rows="4" value={form.description} onChange={change} required /></label>
      <label>Category *<input name="category" value={form.category} onChange={change} required /></label>
      <label>Price (₹) *<input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={change} required /></label>
      <label>Quantity *<input name="quantity" type="number" min="0" step="1" value={form.quantity} onChange={change} required /></label>
      <label>Product Image URL *<input name="image" type="url" value={form.image} onChange={change} required /></label>
      <label>Product Status *<select name="inStock" value={form.inStock} onChange={change}><option value="true">Available</option><option value="false">Unavailable</option></select></label>
      {form.image && <img className="form-image-preview" src={form.image} alt="Product preview" onError={(event) => { event.currentTarget.style.display = "none"; }} onLoad={(event) => { event.currentTarget.style.display = "block"; }} />}
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="action-button" type="submit" disabled={saving}>{saving ? "Saving changes..." : "Save Changes"}</button>
      <Link to="/admin">Cancel</Link>
    </form>
  </section>;
}
export default EditProduct;
