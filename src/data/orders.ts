import { Order } from "@/types/order";

export const initialOrders: Order[] = [
  {
    id: 1,
    customerName: "Rahul Sharma",
    amount: 49950,
    status: "New",
    date: "2026-12-25",
  },
  {
    id: 2,
    customerName: "Priya Patel",
    amount: 125000,
    status: "New",
    date: "2026-12-26",
  },
  {
    id: 3,
    customerName: "Amit Shah",
    amount: 79900,
    status: "Cancelled",
    date: "2026-12-27",
  },
  {
    id: 4,
    customerName: "Neha Desai",
    amount: 250000,
    status: "New",
    date: "2026-12-28",
  },
  {
    id: 5,
    customerName: "Riya Mehta",
    amount: 150050,
    status: "Cancelled",
    date: "2026-12-29",
  },
];