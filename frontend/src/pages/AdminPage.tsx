// frontend/src/pages/AdminPage.tsx
import React, { useEffect, useState } from "react";
import api from "../api/http";
import SweetCard, { type Sweet } from "../components/SweetCard";
import SweetForm from "../components/SweetForm";

const AdminPage: React.FC = () => {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [selected, setSelected] = useState<Sweet | null>(null);
  const [restockQty, setRestockQty] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSweets = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<Sweet[]>("/sweets");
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

  const handleCreateOrUpdate = async (
    data: Omit<Sweet, "id">,
    id?: number
  ) => {
    try {
      if (id) {
        // Update existing sweet
        await api.put(`/sweets/${id}`, data);
      } else {
        // Create new sweet
        await api.post("/sweets", data);
      }
      setSelected(null);
      fetchSweets();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Save failed");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this sweet?")) return;
    try {
      await api.delete(`/sweets/${id}`);
      fetchSweets();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Delete failed");
    }
  };

  const handleRestock = async (id: number) => {
    if (!restockQty || restockQty <= 0) {
      alert("Enter a positive restock quantity");
      return;
    }
    try {
      await api.post(`/sweets/${id}/restock`, { quantity: restockQty });
      setRestockQty(0);
      fetchSweets();
    } catch (err: any) {
      alert(err?.response?.data?.message || "Restock failed");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Admin Panel</h2>
          <p className="text-sm text-slate-500">
            Manage sweets inventory, prices and availability.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)]">
        <SweetForm
          initial={selected}
          onSubmit={handleCreateOrUpdate}
          onCancel={() => setSelected(null)}
        />

        <div className="space-y-2">
          {loading && <div className="text-slate-600">Loading sweets...</div>}
          {error && <div className="text-red-600">{error}</div>}

          <div className="grid gap-3 sm:grid-cols-2">
            {sweets.map((sweet) => (
              <div key={sweet.id} className="flex flex-col gap-2">
                <SweetCard
                  sweet={sweet}
                  onPurchase={() => {}}
                  isAdmin
                  onEdit={setSelected}
                  onDelete={handleDelete}
                />
                <div className="bg-white p-2 rounded-xl shadow-sm flex gap-2 items-center">
                  <input
                    type="number"
                    min={1}
                    className="border border-slate-200 rounded-lg px-2 py-1 w-24 text-sm"
                    placeholder="Qty"
                    value={restockQty || ""}
                    onChange={(e) => setRestockQty(Number(e.target.value))}
                  />
                  <button
                    className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition"
                    onClick={() => handleRestock(sweet.id)}
                  >
                    Restock
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
