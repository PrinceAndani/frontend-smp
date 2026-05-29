import { Link } from "react-router-dom";
import { useState }from "react";
import items from "../data/items";
import ItemCard from "../components/ItemCard";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import {CATEGORIES , PRICE_RANGES} from "../data/filterOptions";
function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("All prices");
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  )
  .filter((item) =>    category === "All" ? true : item.category === category)
  .filter((item) => {
    const range = PRICE_RANGES.find((r) => r.label === priceRange);
    return range ? item.price >= range.min && item.price <= range.max : true;
  });
  
  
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
      <Filter 
        category={category} setCategory={setCategory} priceRange={priceRange} setPriceRange={setPriceRange} 
      />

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