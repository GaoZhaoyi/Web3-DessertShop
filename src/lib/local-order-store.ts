import type { OrderRecord, ReconciliationStatus } from "@/types/store";

const ORDER_STORAGE_KEY = "sweetchain-orders";

function isBrowser() {
  return typeof window !== "undefined";
}

export function getStoredOrders(): OrderRecord[] {
  if (!isBrowser()) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as OrderRecord[]) : [];
  } catch {
    window.localStorage.removeItem(ORDER_STORAGE_KEY);
    return [];
  }
}

function saveStoredOrders(orders: OrderRecord[]) {
  if (!isBrowser()) {
    return;
  }

  window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
}

export function upsertStoredOrder(order: OrderRecord) {
  const current = getStoredOrders();
  const next = current.some((item) => item.orderNumber === order.orderNumber)
    ? current.map((item) =>
        item.orderNumber === order.orderNumber ? order : item
      )
    : [order, ...current];

  saveStoredOrders(next);
}

export function getStoredOrder(orderNumber: string) {
  return getStoredOrders().find((item) => item.orderNumber === orderNumber) ?? null;
}

export function updateStoredOrder(
  orderNumber: string,
  updater: (current: OrderRecord) => OrderRecord
) {
  const current = getStoredOrder(orderNumber);

  if (!current) {
    return null;
  }

  const updated = updater(current);
  upsertStoredOrder(updated);
  return updated;
}

export function updateReconciliationStatus(
  orderNumber: string,
  reconciliationStatus: ReconciliationStatus
) {
  return updateStoredOrder(orderNumber, (current) => ({
    ...current,
    reconciliationStatus,
  }));
}
