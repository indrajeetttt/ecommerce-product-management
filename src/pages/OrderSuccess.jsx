import { Link } from "react-router-dom";
function OrderSuccess(){return <section className="home order-success"><div className="success-mark">✓</div><p className="eyebrow">ORDER PLACED</p><h2>Thank you for your order!</h2><p>Your demo order has been placed successfully. This project does not process real payments.</p><Link className="action-button" to="/products">Continue shopping</Link></section>;}
export default OrderSuccess;
