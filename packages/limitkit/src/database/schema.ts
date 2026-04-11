import { pgTable, text } from "drizzle-orm/pg-core";


export const product = pgTable(
  "product",
  {
    id: text("feature_id").notNull()
  }
)
