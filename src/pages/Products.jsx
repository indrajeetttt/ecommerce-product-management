import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
function Products({ products, loading, onAddToCart, onBuyNow }) {
 const [search,setSearch]=useState(""); const [category,setCategory]=useState("All");
 const categories=["All",...new Set(products.map(p=>p.category).filter(Boolean))];
 const filtered=useMemo(()=>products.filter(p=>p.name.toLowerCase().includes(search.trim().toLowerCase())&&(category==="All"||p.category===category)),[products,search,category]);
 return <section className="home"><div className="hero"><p className="eyebrow">OUR COLLECTION</p><h2>Explore Products</h2><p>Search and filter products, add them to your cart, or buy now.</p></div><section className="toolbar" aria-label="Product search and filters"><label><span>Search products</span><input type="search" placeholder="Search by name..." value={search} onChange={e=>setSearch(e.target.value)}/></label><label><span>Category</span><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c} value={c}>{c}</option>)}</select></label><button type="button" className="reset-button" onClick={()=>{setSearch("");setCategory("All");}}>Reset filters</button></section><div className="results-row"><h3>All Products</h3><span>{loading?"Loading products...":`${filtered.length} products found`}</span></div>{loading&&!products.length?<p className="loading-message">Loading products...</p>:filtered.length?<div className="product-list">{filtered.map(product=><ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onBuyNow={onBuyNow}/>)}</div>:<div className="empty-state"><h3>No products found</h3><p>Try another search or category.</p></div>}</section>;
}
export default Products;
