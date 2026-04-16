import type { LimitkitInstance } from "../types/instance"
import type { LimitkitOptions } from "../types/options"


function createLimitKit<const TOptions extends LimitkitOptions>(
  options: TOptions,
): LimitkitInstance<TOptions> {

  const limitkit: LimitkitInstance<TOptions> = {
    options,
    handler: async (request: Request) => {
      return Response.json({})
    }
  }

  return limitkit
}

export { createLimitKit }
