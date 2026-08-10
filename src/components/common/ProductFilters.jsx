import {
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import {
  setCategory,
  setMinPrice,
  setMaxPrice,
  setMinRating,
  setSortBy,
  resetFilters,
} from "../../store/productSlice";

function ProductFilters({ categories = [] }) {
  const dispatch = useDispatch();

  const {
    category,
    minPrice,
    maxPrice,
    minRating,
    sortBy,
  } = useSelector((state) => state.products);

  return (
    <aside className="filters-panel">
      <div className="filters-title">
        <div>
          <SlidersHorizontal size={20} />
          <h2>Filters</h2>
        </div>

        <button
          type="button"
          className="reset-button"
          onClick={() => dispatch(resetFilters())}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>

      <div className="filter-group">
        <label htmlFor="category">
          Category
        </label>

        <select
          id="category"
          value={category}
          onChange={(event) =>
            dispatch(setCategory(event.target.value))
          }
        >
          <option value="all">
            All Categories
          </option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Price Range</label>

        <div className="price-inputs">
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(event) =>
              dispatch(
                setMinPrice(
                  Number(event.target.value)
                )
              )
            }
            placeholder="Min"
          />

          <span>—</span>

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(event) =>
              dispatch(
                setMaxPrice(
                  Number(event.target.value)
                )
              )
            }
            placeholder="Max"
          />
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="rating">
          Minimum Rating
        </label>

        <select
          id="rating"
          value={minRating}
          onChange={(event) =>
            dispatch(
              setMinRating(
                Number(event.target.value)
              )
            )
          }
        >
          <option value="0">
            All Ratings
          </option>

          <option value="4">
            ⭐ 4.0+
          </option>

          <option value="3">
            ⭐ 3.0+
          </option>

          <option value="2">
            ⭐ 2.0+
          </option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort">
          Sort By
        </label>

        <select
          id="sort"
          value={sortBy}
          onChange={(event) =>
            dispatch(setSortBy(event.target.value))
          }
        >
          <option value="default">
            Recommended
          </option>

          <option value="price-low">
            Price: Low to High
          </option>

          <option value="price-high">
            Price: High to Low
          </option>

          <option value="name-asc">
            Name: A to Z
          </option>

          <option value="name-desc">
            Name: Z to A
          </option>

          <option value="rating">
            Highest Rated
          </option>
        </select>
      </div>
    </aside>
  );
}

export default ProductFilters;