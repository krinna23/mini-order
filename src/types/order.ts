
export type OrderStatus = "New" | "Cancelled";

export type OrderFilter = "All" | OrderStatus;

export interface Order {
  id: number;
  customerName: string;
  amount: number;
  status: OrderStatus;
  date: string;
}
