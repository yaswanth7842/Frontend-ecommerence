import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const BASE_URL = "http://localhost:8092/api/address";

export default function Address() {
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [newAddress, setNewAddress] = useState({
    userId: "",
    fullName: "",
    mobile: "",
    houseNo: "",
    area: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    type: "Home",
    isDefault: false,
  });

  // ================= FETCH ADDRESSES =================
  const fetchAddresses = useCallback(async () => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) return;

    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        `${BASE_URL}/user/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAddresses(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load addresses");
    } finally {
      setLoading(false);
    }
  }, []);

  // ================= AUTH CHECK =================
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      navigate("/login");
      return;
    }

    setNewAddress((prev) => ({
      ...prev,
      userId: userId,
    }));

    fetchAddresses();
  }, [fetchAddresses, navigate]);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setNewAddress((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ================= SAVE ADDRESS =================
  const handleSave = async () => {
    const token = localStorage.getItem("token");

    if (!newAddress.fullName || !newAddress.mobile || !newAddress.pincode) {
      setError("Please fill required fields");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await axios.post(
        `${BASE_URL}/add`,
        newAddress,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchAddresses();

      setNewAddress((prev) => ({
        ...prev,
        fullName: "",
        mobile: "",
        houseNo: "",
        area: "",
        landmark: "",
        city: "",
        state: "",
        pincode: "",
        type: "Home",
        isDefault: false,
      }));

    } catch (err) {
      console.error(err);
      setError("Failed to save address");
    } finally {
      setSaving(false);
    }
  };

  // ================= DELETE ADDRESS =================
  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");

    try {
      await axios.delete(
        `${BASE_URL}/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchAddresses();
    } catch (err) {
      console.error(err);
      setError("Failed to delete address");
    }
  };

  // ================= UI =================
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-6">

        <h1 className="text-4xl font-bold mb-10 text-gray-800">
          Manage Addresses
        </h1>

        {error && (
          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* ADDRESS LIST */}
        {loading ? (
          <div className="text-center text-gray-600">
            Loading addresses...
          </div>
        ) : addresses.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
            <p className="text-lg text-gray-600">
              No saved addresses found.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {addresses.map((a) => (
              <div
                key={a.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-6 border border-gray-100"
              >
                <h2 className="text-lg font-semibold text-gray-800">
                  {a.fullName}
                </h2>

                <p className="text-gray-600 mt-2">
                  {a.houseNo}, {a.area}
                </p>
                <p className="text-gray-600">
                  {a.city}, {a.state} - {a.pincode}
                </p>
                <p className="text-gray-600 mt-1">
                  📞 {a.mobile}
                </p>

                <div className="flex justify-between items-center mt-4">
                  {a.isDefault && (
                    <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full">
                      Default
                    </span>
                  )}

                  <button
                    onClick={() => handleDelete(a.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ADD ADDRESS FORM */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Add New Address
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {Object.keys(newAddress).map((field) =>
              field === "userId" ? null :
              field === "isDefault" ? (
                <div key={field} className="flex items-center gap-3 mt-2">
                  <input
                    type="checkbox"
                    name="isDefault"
                    checked={newAddress.isDefault}
                    onChange={handleChange}
                    className="h-5 w-5"
                  />
                  <label className="text-gray-700">
                    Set as default address
                  </label>
                </div>
              ) : (
                <input
                  key={field}
                  type="text"
                  name={field}
                  value={newAddress[field]}
                  onChange={handleChange}
                  placeholder={field.replace(/([A-Z])/g, " $1")}
                  className="w-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 p-3 rounded-xl outline-none transition"
                />
              )
            )}
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-lg font-medium transition duration-300 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Address"}
          </button>
        </div>
      </div>
    </div>
  );
}