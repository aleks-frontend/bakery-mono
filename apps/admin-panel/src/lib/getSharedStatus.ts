import type { OrderStatus } from "@bakery/api-client"

/** The status every order shares, or "" when they differ or there are none. */
export function getSharedStatus(orders: { status: OrderStatus }[]): OrderStatus | "" {
  const [first] = orders
  if (!first) return ""
  return orders.every((o) => o.status === first.status) ? first.status : ""
}
