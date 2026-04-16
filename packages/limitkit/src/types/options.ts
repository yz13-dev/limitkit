import type { LimitkitPlansModule } from "./schema";


export interface LimitkitOptions {
  plans?: LimitkitPlansModule;
  basePath?: string;
  identify?: (request: Request) => Promise<{
    customerId: string;
    email?: string;
    name?: string;
  } | null>;
}
