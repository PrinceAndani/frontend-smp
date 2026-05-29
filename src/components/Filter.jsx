import {CATEGORIES , PRICE_RANGES} from "../data/filterOptions";

function Filters({ category, setCategory, priceRange, setPriceRange }) {
  return (
    <div className="filters-row">
      <div className="filter-group">
        <label className="filter-label">CATEGORY</label>
        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">PRICE</label>
        <select
          className="filter-select"
          value={priceRange}
          onChange={(e) => setPriceRange(e.target.value)}
        >
          {PRICE_RANGES.map((range) => (
            <option key={range.label} value={range.label}>{range.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Filters;