import { Product } from "./type";





export const product = (options: Product) => {
  const ctx: { product: Product } = {
    product: options
  }
  return {
    isDisabled: async () => { },
    toggle: async () => { },
    check: async () => { },
    increase: async () => { },
    decrease: async () => { }
  }
}
