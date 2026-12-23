import { describe, expect, it } from "vitest"
import type { OrderStatus } from "@bakery/api-client"
import { getSharedStatus } from "./getSharedStatus"

const withStatus = (...statuses: OrderStatus[]) => statuses.map((status) => ({ status }))

describe("getSharedStatus", () => {
  it("returns the status all selected orders share", () => {
    expect(getSharedStatus(withStatus("DELIVERED", "DELIVERED"))).toBe("DELIVERED")
  })

  it("returns the status of a single selected order", () => {
    expect(getSharedStatus(withStatus("NOT_RECEIVED"))).toBe("NOT_RECEIVED")
  })

  it("returns an empty string when statuses are mixed", () => {
    expect(getSharedStatus(withStatus("NOT_RECEIVED", "DELIVERED"))).toBe("")
  })

  it("returns an empty string when nothing is selected", () => {
    expect(getSharedStatus([])).toBe("")
  })
})
