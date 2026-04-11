import { PgTable } from "drizzle-orm/pg-core";
import { product } from "../database/schema";

export type Product = {
  name: string;
  table: PgTable
}


const monitor: Product = {
  name: "Monitor",
  table: product
}
