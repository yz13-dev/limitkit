import type { LimitkitOptions } from "./options";

export type LimitkitInstance<TOptions extends LimitkitOptions = LimitkitOptions> = {
  options: TOptions;
  handler: (request: Request) => Promise<Response>;
};
