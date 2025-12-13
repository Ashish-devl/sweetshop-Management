import React, { useEffect, useState } from "react";
import api from "../api/http";
import SweetCard, { type Sweet } from "../components/SweetCard";

const DashboardPage: React.FC = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const fetchSweets = async (params?: any) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<Sweet[]>(params ? "/sweets/search" : "/sweets", {
        params
      });
      setSweets(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load sweets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params: any = {};
    if (name) params.name = name;
    if (category) params.category = category;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    fetchSweets(params);
  };

  const handlePurchase = async (id: number) => {
    const qty = 1;
    try {
      await api.post(`/sweets/${id}/purchase`, { quantity: qty });
      fetchSweets();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Purchase failed");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Available Sweets</h2>
          <p className="text-sm text-slate-500">
            Browse, search and purchase your favourite sweets.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSearch}
        className="flex flex-wrap gap-2 bg-white/90 p-3 md:p-4 rounded-xl shadow-sm"
      >
        <input
          placeholder="Name"
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-30"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Category"
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-30"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="number"
          placeholder="Min Price"
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm w-28"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max Price"
          className="border border-slate-200 rounded-lg px-3 py-2 text-sm w-28"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
        >
          Search
        </button>
      </form>

      {loading && <div className="text-slate-600">Loading sweets...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sweets.map((sweet) => (
          <SweetCard key={sweet.id} sweet={sweet} onPurchase={handlePurchase} />
        ))}
      </div>
    </div>
  );
};

export default DashboardPage;
