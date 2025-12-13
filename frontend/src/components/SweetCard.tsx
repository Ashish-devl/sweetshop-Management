import React from "react";

export interface Sweet {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

interface SweetCardProps {
  sweet: Sweet;
  onPurchase: (id: number) => void;
  isAdmin?: boolean;
  onEdit?: (sweet: Sweet) => void;
  onDelete?: (id: number) => void;
}

const SweetCard: React.FC<SweetCardProps> = ({
  sweet,
  onPurchase,
  isAdmin,
  onEdit,
  onDelete
}) => {
  const isOutOfStock = sweet.quantity === 0;

  return (
    <div className="border border-slate-200 rounded-xl p-4 shadow-sm bg-white flex flex-col gap-3 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start gap-2">
        <div>
          <h3 className="font-semibold text-lg text-slate-800">{sweet.name}</h3>
          <p className="text-xs uppercase tracking-wide text-pink-600">
            {sweet.category}
          </p>
        </div>
        <span className="text-sm font-semibold text-emerald-700">
          ₹{sweet.price}
        </span>
      </div>

      <div className="flex justify-between items-center text-sm text-slate-600">
        <span>Stock: {sweet.quantity}</span>
        <button
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            isOutOfStock
              ? "bg-slate-100 text-slate-500"
              : "bg-emerald-100 text-emerald-700"
          }`}
          disabled
        >
          {isOutOfStock ? "Out of stock" : "Available"}
        </button>
      </div>

      <button
        className={`mt-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
          isOutOfStock
            ? "bg-slate-200 text-slate-500 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
        disabled={isOutOfStock}
        onClick={() => onPurchase(sweet.id)}
      >
        {isOutOfStock ? "Cannot purchase" : "Purchase"}
      </button>

      {isAdmin && (
        <div className="flex justify-between mt-2 text-xs gap-2">
          <button
            className="flex-1 px-2 py-1 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white transition"
            onClick={() => onEdit && onEdit(sweet)}
          >
            Edit
          </button>
          <button
            className="flex-1 px-2 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white transition"
            onClick={() => onDelete && onDelete(sweet.id)}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default SweetCard;
