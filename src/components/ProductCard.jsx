import { Link } from "react-router-dom";
function ProductCard({ product, onAddToCart, onBuyNow }) {
 const available=product.inStock!==false && Number(product.quantity ?? 1)>0;
 return <article className="product-card"><Link to={`/products/${product.id}`} className="product-detail-link"><div className="product-image-wrap"><img src={product.image} alt={product.name} loading="lazy"/></div><div className="product-info"><p className="category">{product.category}</p><h3>{product.name}</h3><p className="price">₹{Number(product.price).toLocaleString("en-IN")}</p></div></Link><div className="product-card-controls"><Link className="details-button" to={`/products/${product.id}`}>View details</Link><button className="card-cart-button" type="button" disabled={!available} onClick={()=>onAddToCart(product)}>Add to cart</button><button className="card-buy-button" type="button" disabled={!available} onClick={()=>onBuyNow(product)}>Buy now</button></div></article>;
}
export default ProductCard;
