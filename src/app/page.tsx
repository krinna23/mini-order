
"use client";

import { useState, useEffect } from "react";
import { initialOrders } from "@/data/orders";
import { Order, OrderFilter } from "@/types/order";
import OrderForm from "@/components/OrderForm";
import OrdersFilter from "@/components/OrderFilters";
import OrdersTable from "@/components/OrdersTable";
import OrderStats from "@/components/OrderStats";

export default function Home() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [activeFilter, setActiveFilter] = useState<OrderFilter>("All");
  const [showOrderForm, setShowOrderForm] = useState(false);

  const [pendingCancelOrderId, setPendingCancelOrderId] =
    useState<number | null>(null);

  const [toastMessage, setToastMessage] = useState("");

  // Automatically hide notifications
  useEffect(() => {
    if (!toastMessage) return;

    const timer = setTimeout(() => {
      setToastMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Statistics
  const totalOrders = orders.length;

  const newOrders = orders.filter(
    (order) => order.status === "New"
  ).length;

  const cancelledOrders = orders.filter(
    (order) => order.status === "Cancelled"
  ).length;

  // Filter orders
  const filteredOrders =
    activeFilter === "All"
      ? orders
      : orders.filter(
          (order) => order.status === activeFilter
        );

  // Add order
  function handleAddOrder(customerName: string, amount: number) {
    const today = new Date();

    const formattedDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    const newOrder: Order = {
      id: Math.max(0, ...orders.map((order) => order.id)) + 1,
      customerName,
      amount,
      status: "New",
      date: formattedDate,
    };

    setOrders((previousOrders) => [
      ...previousOrders,
      newOrder,
    ]);

    setShowOrderForm(false);
    setToastMessage("Order added successfully!");
  }

  // Open cancellation confirmation
  function handleCancelOrder(orderId: number) {
    setPendingCancelOrderId(orderId);
  }

  // Confirm cancellation
  function confirmCancelOrder() {
    if (pendingCancelOrderId === null) return;

    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === pendingCancelOrderId
          ? { ...order, status: "Cancelled" }
          : order
      )
    );

    setPendingCancelOrderId(null);
    setToastMessage("Order cancelled successfully!");
  }

  return (
    <main className="min-h-screen bg-[#F7F3EB] text-[#292824] lg:flex">

      {/* SIDEBAR */}
      <aside className="w-full shrink-0 border-b border-[#E8E0D5] bg-[#292824] text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[250px] lg:flex-col lg:border-b-0">

        {/* Brand */}
        <div className="border-b border-white/10 px-7 py-7">
          <div className="text-2xl font-bold tracking-[0.12em]">
            ORDER<span className="text-[#D97757]">LY.</span>
          </div>

          <p className="mt-1 text-xs tracking-wider text-white/50">
            MANAGEMENT SPACE
          </p>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-7">
          <p className="mb-4 px-3 text-[10px] font-semibold tracking-[0.2em] text-white/40">
            WORKSPACE
          </p>

          <div className="flex items-center gap-3 rounded-xl bg-[#D97757] px-4 py-3 text-sm font-medium text-white">
            <span>▦</span>
            Dashboard
          </div>

         
        </nav>

        {/* Bottom information */}
        <div className="mt-auto hidden border-t border-white/10 p-5 lg:block">
          <div className="rounded-xl bg-white/5 p-4">
            <p className="text-sm font-medium">Order Management</p>
            <p className="mt-1 text-xs leading-5 text-white/45">
              Manage your customer orders in one place.
            </p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:px-10 lg:py-9">

        {/* HEADER */}
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D97757]">
              Workspace / Overview
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#292824] sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#858078]">
              Welcome back! Here's what's happening with your orders.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#E8E0D5] bg-white px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5E6DD] text-sm font-bold text-[#B85E42]">
              O
            </div>

            <div>
              <p className="text-sm font-semibold">Shop Owner</p>
              <p className="text-xs text-[#99938A]">Administrator</p>
            </div>
          </div>

        </header>

        {/* STATISTICS */}
        <section className="mb-9">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Overview</h2>
            <span className="text-xs text-[#99938A]">
              Current order summary
            </span>
          </div>

          <OrderStats
            totalOrders={totalOrders}
            newOrders={newOrders}
            cancelledOrders={cancelledOrders}
          />
        </section>

        {/* ORDERS SECTION */}
        <section className="overflow-hidden rounded-2xl border border-[#E8E0D5] bg-white shadow-[0_4px_20px_rgba(41,40,36,0.035)]">

          {/* Section heading */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0ECE5] px-5 py-6 sm:px-7">

            <div>
              <h2 className="text-xl font-bold text-[#292824]">
                Orders
              </h2>

              <p className="mt-1 text-sm text-[#99938A]">
                View and manage all customer orders.
              </p>
            </div>

            <button
              onClick={() => setShowOrderForm(true)}
              className="rounded-xl bg-[#D97757] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#C56849] hover:shadow-md"
            >
              + Add Order
            </button>

          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F0ECE5] px-5 py-5 sm:px-7">

            <div>
              <h3 className="text-sm font-semibold">
                All Orders
              </h3>

              <p className="mt-1 text-xs text-[#99938A]">
                {filteredOrders.length} orders displayed
              </p>
            </div>

            <OrdersFilter
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

          </div>

          {/* Table */}
          <div className="overflow-x-auto p-4 sm:p-6">
            <OrdersTable
              orders={filteredOrders}
              onCancelOrder={handleCancelOrder}
            />
          </div>

          {/* Footer */}
          <div className="border-t border-[#F0ECE5] px-6 py-4">
            <p className="text-xs text-[#99938A]">
              Showing {filteredOrders.length} of {totalOrders} orders
            </p>
          </div>

        </section>

        {/* ORDER FORM MODAL */}
        {showOrderForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#292824]/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
              <OrderForm
                onAddOrder={handleAddOrder}
                onClose={() => setShowOrderForm(false)}
              />
            </div>
          </div>
        )}

        {/* CANCEL CONFIRMATION */}
        {pendingCancelOrderId !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#292824]/50 p-4 backdrop-blur-sm">

            <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCEDEA] text-2xl text-[#D97757]">
                !
              </div>

              <h2 className="text-xl font-bold">
                Cancel this order?
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#858078]">
                Are you sure you want to cancel this order?
                Its status will be changed to Cancelled.
              </p>

              <div className="mt-7 flex justify-end gap-3">

                <button
                  onClick={() => setPendingCancelOrderId(null)}
                  className="rounded-xl border border-[#E8E0D5] px-5 py-2.5 text-sm font-medium text-[#5E5A53] transition hover:bg-[#F7F3EB]"
                >
                  Go Back
                </button>

                <button
                  onClick={confirmCancelOrder}
                  className="rounded-xl bg-[#C65F4B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#AE4F3E]"
                >
                  Yes, Cancel
                </button>

              </div>

            </div>
          </div>
        )}

        {/* SUCCESS NOTIFICATION */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-[60] flex items-center gap-3 rounded-xl border border-[#E5EBDD] bg-white px-5 py-4 shadow-xl">

            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF3E9] text-lg text-[#54845B]">
              ✓
            </div>

            <p className="text-sm font-semibold text-[#292824]">
              {toastMessage}
            </p>

          </div>
        )}

      </section>
    </main>
  );
}
