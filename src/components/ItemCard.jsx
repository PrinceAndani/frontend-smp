import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import RatingWidget from "./RatingWidget";
function ItemCard({ item }){
    const { addToCart } = useCart();
    return (
        <div className="item-card">
            <Link to={`/item/${item.id}`} className="item-card-image-link">
                <div className="item-card-image">
                    <img src={item.image} alt={item.name} />
                    <span className="item-card-category">{item.category}</span> 
                </div>
            </Link>

            <div className="item-card-body">
                <Link to={`/item/${item.id}`} className="item-card-name">
                    {item.name}
                </Link>
                <p className="item-card-description">{item.description}</p>
            </div>

            <div className="item-card-footer">
                <span className="item-card-price">${item.price.toFixed(2)}</span>
                <div className="item-card-actions">
                    <button className="btn btn-sm" onClick={() => addToCart(item)}>
                        Add to Cart
                    </button>
                    <Link to={`/item/${item.id}`} className="item-card-view-link">
                        <button className="btn btn-sm btn-ghost">
                            View Details
                        </button>
                    </Link>
                </div>
                <div className="item-card-rating">
                        <RatingWidget />
                </div>
            </div>
        </div>
        
    )
}

export default ItemCard;