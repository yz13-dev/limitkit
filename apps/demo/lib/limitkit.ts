import { createLimitKit } from "limitkitjs"
import { free, pro, ultra } from "./plans"

export const limitkit = createLimitKit({
  plans: [pro, ultra, free],
})
