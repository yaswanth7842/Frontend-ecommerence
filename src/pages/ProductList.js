import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "http://localhost:8092";

export default function ProductList() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState("latest");
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [inStockOnly, setInStockOnly] = useState(false);

  // ================= FETCH ALL =================
  const fetchAllProducts = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${BASE_URL}/products/all`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    setProducts(data);
  };

  // ================= FETCH BY CATEGORY =================
  const fetchByCategory = async (category) => {
    const token = localStorage.getItem("token");

    if (category === "ALL") {
      fetchAllProducts();
      return;
    }

    const res = await fetch(
      `${BASE_URL}/products/category/${category}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    const data = await res.json();
    setProducts(data);
  };

  // ================= INITIAL LOAD =================
  useEffect(() => {
    fetchAllProducts();
  }, []);

  // ================= HELPERS =================
  const getFinalPrice = (p) => p.offerPrice ?? p.price ?? 0;

  // ================= FILTER + SORT =================
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // PRICE FILTER
    result = result.filter(
      (p) =>
        getFinalPrice(p) >= priceRange[0] &&
        getFinalPrice(p) <= priceRange[1]
    );

    // STOCK FILTER
    if (inStockOnly) {
      result = result.filter((p) => p.stock > 0);
    }

    // SORTING (FIXED)
    result.sort((a, b) => {
      if (sortBy === "latest") return b.id - a.id;
      if (sortBy === "priceLow")
        return getFinalPrice(a) - getFinalPrice(b);
      if (sortBy === "priceHigh")
        return getFinalPrice(b) - getFinalPrice(a);
      return 0;
    });

    return result;
  }, [products, priceRange, inStockOnly, sortBy]);

  return (
    <div className="max-w-7xl mx-auto pt-28 pb-16 px-6">
      <div className="flex gap-12">

        {/* ================= SIDEBAR ================= */}
        <div className="w-80">
          <div className="sticky top-28 h-[calc(100vh-120px)] overflow-y-auto bg-gray-50 p-6 rounded-xl shadow-sm">

            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Filters</h2>
              <button
                onClick={() => {
                  setActiveCategory("ALL");
                  setSortBy("latest");
                  setPriceRange([0, 100000]);
                  setInStockOnly(false);
                  fetchAllProducts();
                }}
                className="text-purple-600 text-sm"
              >
                Reset
              </button>
            </div>

            {/* CATEGORY (Backend Filter) */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Category</h3>

              {["ALL", "Chairs", "Sofas", "Beds"].map((cat) => (
                <div key={cat} className="flex items-center mb-2">
                  <input
                    type="radio"
                    name="category"
                    checked={activeCategory === cat}
                    onChange={() => {
                      setActiveCategory(cat);
                      fetchByCategory(cat);
                    }}
                    className="mr-2"
                  />
                  <label className="text-gray-600">{cat}</label>
                </div>
              ))}
            </div>

            {/* PRICE RANGE */}
            <div className="mb-8">
              <h3 className="font-semibold mb-3">Price Range</h3>

              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>₹{priceRange[0]}</span>
                <span>₹{priceRange[1]}</span>
              </div>

              <input
                type="range"
                min="0"
                max="100000"
                value={priceRange[1]}
                onChange={(e) =>
                  setPriceRange([0, Number(e.target.value)])
                }
                className="w-full accent-purple-600"
              />
            </div>

            {/* STOCK */}
            <div>
              <h3 className="font-semibold mb-3">Availability</h3>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={() => setInStockOnly(!inStockOnly)}
                  className="mr-2"
                />
                <label className="text-gray-600">
                  Show In Stock
                </label>
              </div>
            </div>

            {/* SORT */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">Sort By</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full border p-2 rounded-md"
              >
                <option value="latest">Latest</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
              </select>
            </div>

          </div>
        </div>

        {/* ================= PRODUCT GRID ================= */}
        <div className="flex-1">

          <h1 className="text-4xl font-serif text-center mb-12 tracking-wide">
           Get Your home Furniture
          </h1>

          <div className="grid md:grid-cols-3 gap-10">
            {filteredProducts.map((p) => {
              const discount =
                p.offerPrice && p.price
                  ? Math.round(
                      ((p.price - p.offerPrice) / p.price) * 100
                    )
                  : 0;

              return (
                <div
                  key={p.id}
                  onClick={() => navigate(`/product/${p.id}`)}
                  className="relative cursor-pointer group"
                >
                  {discount > 0 && (
                    <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1">
                      SALE
                    </span>
                  )}

                  <img
                    src={`${BASE_URL}${p.imageUrls?.[0]}`}
                    alt={p.name}
                    className="w-full h-72 object-contain group-hover:scale-105 transition"
                  />

                  <div className="mt-4 text-center">
                    <h3 className="uppercase font-semibold">
                      {p.name}
                    </h3>

                    <div className="mt-2">
                      {discount > 0 ? (
                        <>
                          <span className="line-through text-gray-400 mr-2">
                            ₹{p.price}
                          </span>
                          <span className="font-semibold">
                            ₹{p.offerPrice}
                          </span>
                        </>
                      ) : (
                        <span className="font-semibold">
                          ₹{p.price}
                        </span>
                      )}
                    </div>

                    <div className="text-yellow-500 mt-2">
                      {"★".repeat(p.rating || 4)}
                    </div>

                    <div className="mt-1 text-sm">
                      {p.stock > 0 ? (
                        <span className="text-green-600">
                          In Stock
                        </span>
                      ) : (
                        <span className="text-red-500">
                          Out of Stock
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}