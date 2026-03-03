import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Review from "../pages/Review";

const BASE_URL = "http://localhost:8092";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [activeMedia, setActiveMedia] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");

  /* ================= PRODUCT ================= */
  useEffect(() => {
    setLoading(true);
    fetch(`${BASE_URL}/products/id/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        const media = [
          ...(data.imageUrls || []),
          ...(data.videoPaths || [])
        ];
        setActiveMedia(media[0] || "");
      })
      .finally(() => setLoading(false));
  }, [id]);

  /* ================= RELATED ================= */
  useEffect(() => {
    fetch(`${BASE_URL}/products/all`)
      .then(res => res.json())
      .then(data => {
        const latest = data
          .filter(p => String(p.id) !== String(id))
          .slice(0, 5);
        setRelatedProducts(latest);
      });
  }, [id]);

  const handleAddToCart = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const res = await fetch(`${BASE_URL}/api/cart/add/${product.id}`, {
        method: "POST",
        headers: { Authorization: "Bearer " + token },
      });

      if (!res.ok) throw new Error();

      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    } catch {
      alert("Failed to add product");
    }
  };

  if (loading || !product) return null;

  const resolveUrl = url =>
    url?.startsWith("http") ? url : `${BASE_URL}${url}`;

  const isVideo = url =>
    url?.endsWith(".mp4") ||
    url?.endsWith(".webm") ||
    url?.endsWith(".ogg");

  const mediaList = [
    ...(product.imageUrls || []),
    ...(product.videoPaths || [])
  ];

  const nextMedia = () => {
    const index = mediaList.indexOf(activeMedia);
    setActiveMedia(mediaList[(index + 1) % mediaList.length]);
  };

  const prevMedia = () => {
    const index = mediaList.indexOf(activeMedia);
    setActiveMedia(
      mediaList[(index - 1 + mediaList.length) % mediaList.length]
    );
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">

      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-6">
        Home &gt; Living &gt; Entertainment Units &gt;{" "}
        <span className="text-black font-medium">{product.name}</span>
      </div>

      {/* ================= MAIN SECTION ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16">

        {/* LEFT */}
        <div>

          <div className="relative border rounded-lg bg-white h-[500px] flex items-center justify-center group">

            <button
              onClick={prevMedia}
              className="absolute left-3 bg-white shadow p-2 rounded-full opacity-0 group-hover:opacity-100"
            >
              ◀
            </button>

            {isVideo(activeMedia) ? (
              <video controls className="max-h-full object-contain p-6">
                <source src={resolveUrl(activeMedia)} />
              </video>
            ) : (
              <img
                src={resolveUrl(activeMedia)}
                className="max-h-full object-contain p-6"
                alt=""
              />
            )}

            <button
              onClick={nextMedia}
              className="absolute right-3 bg-white shadow p-2 rounded-full opacity-0 group-hover:opacity-100"
            >
              ▶
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-2">
            Roll over image to zoom
          </p>

          <div className="flex gap-4 mt-6 overflow-x-auto">
            {mediaList.map((m, i) => (
              <div
                key={i}
                onClick={() => setActiveMedia(m)}
                className={`border p-1 cursor-pointer ${
                  activeMedia === m
                    ? "border-black"
                    : "border-gray-300"
                }`}
              >
                {isVideo(m) ? (
                  <video
                    src={resolveUrl(m)}
                    muted
                    className="w-24 h-24 object-cover"
                  />
                ) : (
                  <img
                    src={resolveUrl(m)}
                    className="w-24 h-24 object-contain"
                    alt=""
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          <h1 className="text-3xl font-semibold">
            {product.name}
          </h1>

          <div className="text-3xl font-bold">
            ₹{product.offerPrice ?? product.price}
          </div>

          <div className="bg-[#0f766e] text-white p-4 rounded-md flex justify-between">
            <span>EMI from ₹1364.09/month</span>
            <button className="underline text-sm">View Plans</button>
          </div>

          <div className="text-sm text-gray-600">
            ✔ 100% Secured by <span className="font-semibold">CCAvenue</span>
          </div>

          <div>
            <p className="mb-2 font-medium">Quantity</p>
            <select
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              className="border px-3 py-2"
            >
              {[1,2,3,4,5].map(q => (
                <option key={q}>{q}</option>
              ))}
            </select>
          </div>

          {addedToCart && (
            <p className="text-green-600 font-semibold">
              ✔ Product added
            </p>
          )}

          <button
            onClick={handleAddToCart}
            className="w-full bg-[#0f766e] text-white py-4 rounded-md font-semibold"
          >
            ADD TO CART
          </button>

          <button className="w-full bg-black text-white py-4 rounded-md font-semibold">
            BUY NOW
          </button>
        </div>
      </div>

      {/* ================= TABS ================= */}
      <div className="mt-20">

        <div className="flex gap-4 border-b">
          {["overview","details","care","warranty","reviews"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 ${
                activeTab === tab
                  ? "bg-[#0f766e] text-white rounded-t-md"
                  : "border rounded-t-md"
              }`}
            >
              {tab.charAt(0).toUpperCase()+tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="border p-6">
          {activeTab === "overview" && (
            <p>{product.description}</p>
          )}

          {activeTab === "reviews" && (
  <Review productId={product.id} />
)}

          {activeTab !== "overview" && activeTab !== "reviews" && (
            <p>Content coming soon.</p>
          )}
        </div>
      </div>

      {/* ================= RELATED ================= */}
      <div className="mt-20">
        <h2 className="text-2xl font-semibold mb-6">
          Related Products
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {relatedProducts.map(p => (
            <div
              key={p.id}
              onClick={() => navigate(`/product/${p.id}`)}
              className="cursor-pointer"
            >
              <div className="border h-48 bg-gray-100 flex items-center justify-center">
                <img
                  src={resolveUrl(p.imageUrls?.[0])}
                  className="h-full object-contain"
                  alt=""
                />
              </div>
              <h3 className="mt-2 text-sm font-semibold">
                {p.name}
              </h3>
              <p className="text-sm font-bold">
                ₹{p.offerPrice ?? p.price}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}