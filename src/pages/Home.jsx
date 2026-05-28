import { Link } from "react-router-dom";
import { useState }from "react";
import items from "../data/items";
import ItemCard from "../components/ItemCard";
import SearchBar from "../components/SearchBar";
function Home() {
  const [search, setSearch] = useState("");
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <main className="page home-page">
      <section className="home-hero">
        <div>
          <p className="hero-eyebrow">Curated marketplace</p>
          <h1 className="hero-title">
            Discover premium products that feel made for you.
          </h1>
          <p className="hero-copy">
            Shop everyday favorites across home, tech, fitness, and lifestyle.
            Every item is selected for quality, value, and real usefulness.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-ghost">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <SearchBar search={search} setSearch={setSearch}/>
      {filteredItems.length === 0 ? (
        <div className="empty-state">No items found matching your search.</div>
      ) : (
      <section className="item-grid">
        {filteredItems.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}      
      </section> 
      )}
    </main>
  );
}

export default Home;