export type Product = {
  id: string;
  name: string;
  category: string;
  image: string;
  priceHKD: number;
  priceCNY: number;
  description: string;
  tags: string[];
  stockLabel: string;
};

export type CartItem = {
  id: string;
  name: string;
  image: string;
  priceHKD: number;
  priceCNY: number;
  quantity: number;
};

export type CheckoutFormData = {
  customerName: string;
  phone: string;
  fulfillmentType: "pickup" | "delivery";
  pickupSlot: string;
  notes: string;
};

export type OrderPaymentStatus =
  | "pending_signature"
  | "signed"
  | "pending_payment"
  | "paid"
  | "failed";

export type ReconciliationStatus =
  | "unmatched"
  | "pending_review"
  | "reconciled";

export type OrderRecord = {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  fulfillmentType: "pickup" | "delivery";
  pickupSlot: string;
  notes: string;
  items: CartItem[];
  totalHKD: number;
  totalCNY: number;
  walletAddress?: string;
  chainId?: number;
  signature?: string;
  signatureStatus: "unsigned" | "signed";
  paymentStatus: OrderPaymentStatus;
  reconciliationStatus: ReconciliationStatus;
  txHash?: string;
  paidAt?: string;
};
