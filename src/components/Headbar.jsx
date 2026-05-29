import { useTheme } from "../context/ThemeContext";
import { useCart} from "../context/CartContext";
import { NavLink } from "react-router-dom";
const NAV_ITEMS = [
  { label: "Shop",        path: "/" },
  { label: "Collections", path: "/collections" },
  { label: "About",       path: "/about" },
  { label: "Contact",     path: "/contact" },
];

function Headbar({onCartOpen, onSignIN, onSignOut, username}) {
  const {darkMode, toggleTheme}=useTheme();
  const {itemCount} = useCart();
  return (
    <header className="header">
      <div className="header-brand">
        <span className="brand-mark">MS</span>
        <div>
          <span className="brand-name">MiniShop</span>
          <span className="brand-tagline">
            Curated essentials, better shopping
          </span>
        </div>
      </div>

      <nav className="header-nav">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.label} to={item.path} className="nav-link">
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {darkMode ? "☀ Light" : "☾ Dark"}
        </button>
        <button type="button" className="btn btn-sm btn-ghost" onClick={onCartOpen}>
          Cart {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
        </button>
        { username ? (
            <div className="user-info">
              <span className="header-username">{username}</span>
              <button className="btn btn-sm btn-ghost" onClick={onSignOut}>
                Sign Out
              </button>
            </div>
          ) : (
            <button className="btn btn-sm btn-ghost" onClick={onSignIN}>
              Sign In
            </button>
        )}
        
      </div>
    </header>
  );
}

export default Headbar;
