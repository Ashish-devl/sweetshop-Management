import React, { useEffect, useState } from "react";
import type { Sweet } from "./SweetCard";

interface SweetFormProps {
  initial?: Sweet | null;
  onSubmit: (data: Omit<Sweet, "id">, id?: number) => void;
  onCancel?: () => void;
}

const SweetForm: React.FC<SweetFormProps> = ({ initial, onSubmit, onCancel }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(0);

  useEffect(() => {
    if (initial) {
      setName(initial.name);
      setCategory(initial.category);
      setPrice(initial.price);
      setQuantity(initial.quantity);
    } else {
      setName("");
      setCategory("");
      setPrice(0);
      setQuantity(0);
    }
  }, [initial]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(
      { name, category, price: Number(price), quantity: Number(quantity) },
      initial?.id
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 bg-white p-3 rounded shadow">
      <h3 className="font-semibold">{initial ? "Edit Sweet" : "Add Sweet"}</h3>
      <div>
        <label className="block text-sm">Name</label>
        <input
          className="border rounded w-full px-2 py-1"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm">Category</label>
        <input
          className="border rounded w-full px-2 py-1"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm">Price</label>
        <input
          type="number"
          className="border rounded w-full px-2 py-1"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          required
          min={0}
        />
      </div>
      <div>
        <label className="block text-sm">Quantity</label>
        <input
          type="number"
          className="border rounded w-full px-2 py-1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          required
          min={0}
        />
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-green-600 text-white px-3 py-1 rounded"
        >
          {initial ? "Update" : "Create"}
        </button>
        {onCancel && (
          <button
            type="button"
            className="bg-gray-300 text-gray-800 px-3 py-1 rounded"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default SweetForm;
