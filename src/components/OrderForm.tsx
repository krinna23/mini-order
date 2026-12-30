
"use client";

import { useState } from "react";

interface OrderFormProps {
  onAddOrder: (customerName: string, amount: number) => void;
  onClose: () => void;
}

export default function OrderForm({
  onAddOrder,
  onClose,
}: OrderFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = customerName.trim();

    // Check empty customer name
    if (!trimmedName) {
      setError("Please enter customer name.");
      return;
    }

    // Allow letters, spaces, apostrophes and hyphens only
    const namePattern = /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u;

    if (!namePattern.test(trimmedName)) {
      setError(
        "Customer name can contain only letters, spaces, hyphens and apostrophes."
      );
      return;
    }

    // Check empty amount
    if (!amount.trim()) {
      setError("Please enter an order amount.");
      return;
    }

    const rupees = Number(amount);

    // Validate amount
    if (!Number.isFinite(rupees) || rupees <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    const paise = Math.round(rupees * 100);

    setError("");
    onAddOrder(trimmedName, paise);
    onClose();
  };

  return (
    <div className="rounded-2xl border border-[#EAE8E1] bg-white p-6 shadow-sm">

      {/* Form Heading */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#D97757]">
            New transaction
          </p>

          <h2 className="mt-2 text-xl font-bold text-[#202421]">
            Create an order
          </h2>

          <p className="mt-1 text-sm text-[#858780]">
            Enter the customer and order details below.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-xl text-[#858780] hover:text-[#202421]"
          aria-label="Close form"
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Customer Name */}
        <div>
          <label className="mb-2 block text-sm font-medium text-[#202421]">
            Customer name
          </label>

          <input
            type="text"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              setError("");
            }}
            placeholder="Enter customer name"
            autoComplete="name"
            className="w-full rounded-xl border border-[#EAE8E1] bg-[#FAFAF8] px-4 py-3 text-sm text-[#202421] outline-none transition placeholder:text-[#A4A49E] focus:border-[#D97757] focus:ring-2 focus:ring-[#D97757]/10"
          />
        </div>

        {/* Order Amount */}
        <div>
          <label className="mb-2 block text-sm font-medium text-[#202421]">
            Order amount
          </label>

          <div className="flex items-center rounded-xl border border-[#EAE8E1] bg-[#FAFAF8] px-4 focus-within:border-[#D97757] focus-within:ring-2 focus-within:ring-[#D97757]/10">

            <span className="text-sm text-[#858780]">₹</span>

            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError("");
              }}
              placeholder="0.00"
              className="w-full bg-transparent px-3 py-3 text-sm text-[#202421] outline-none placeholder:text-[#A4A49E]"
            />

          </div>
        </div>

        {/* Validation Error */}
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600"
          >
            {error}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">

          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-[#EAE8E1] px-4 py-3 text-sm font-semibold text-[#555750] transition hover:bg-[#F7F6F2]"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex-1 rounded-xl bg-[#D97757] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#C56849]"
          >
            Add Order
          </button>

        </div>
      </form>
    </div>
  );
}
