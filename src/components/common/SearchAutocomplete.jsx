import { Search, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { Link } from "react-router-dom";

import { setSearchTerm } from "../../store/productSlice";

function SearchAutocomplete() {
  const dispatch = useDispatch();

  const products = useSelector(
    (state) => state.products.products
  );

  const searchTerm = useSelector(
    (state) => state.products.searchTerm
  );

  const [focused, setFocused] = useState(false);

  const suggestions =
    searchTerm.trim().length > 0
      ? products
          .filter((product) =>
            product.title
              .toLowerCase()
              .includes(
                searchTerm.toLowerCase()
              )
          )
          .slice(0, 6)
      : [];

  const clearSearch = () => {
    dispatch(setSearchTerm(""));
  };

  return (
    <div className="search-wrapper">
      <div className="search-box">
        <Search size={20} />

        <input
          type="text"
          value={searchTerm}
          placeholder="Search products..."
          onFocus={() => setFocused(true)}
          onChange={(event) =>
            dispatch(
              setSearchTerm(event.target.value)
            )
          }
        />

        {searchTerm && (
          <button
            type="button"
            className="clear-search"
            onClick={clearSearch}
          >
            <X size={18} />
          </button>
        )}
      </div>

      {focused &&
        searchTerm &&
        suggestions.length > 0 && (
          <div className="autocomplete-dropdown">
            {suggestions.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="autocomplete-item"
                onClick={() => setFocused(false)}
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <div>
                  <strong>
                    {product.title}
                  </strong>

                  <span>
                    ${Number(product.price).toFixed(2)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
    </div>
  );
}

export default SearchAutocomplete;