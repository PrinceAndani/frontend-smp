import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Headbar from "./components/Headbar";
import Home from "./pages/Home";
import ItemPage from "./pages/ItemPage";
import About from "./pages/About";
import Collections from "./pages/Collections";
import Contact from "./pages/Contact";
import CartSidebar from "./components/CartSidebar";
import SignInPopup from "./components/SignInPopup";
function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);  
  const [username, setUsername] = useState(null);
  return (
    <div className="app">
      <Headbar 
        onCartOpen={() => setCartOpen(true)}
        onSignIN={() => setSignInOpen(true)} 
        onSignOut={() => setUsername(null)} 
        username={username}
      />

      <main className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/item/:id" element={<ItemPage />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)}>
          <div onClick={(e) => e.stopPropagation()}>
            <CartSidebar onClose={() => setCartOpen(false)} />
          </div>    
        </div>
      )
      }
      {signInOpen && (
        <SignInPopup 
          onClose={() => setSignInOpen(false)} 
          onSuccess={(email) => {
            setUsername(email);
            setSignInOpen(false);
          }} 
        />
      )}
    </div>
  );
}

export default App;
