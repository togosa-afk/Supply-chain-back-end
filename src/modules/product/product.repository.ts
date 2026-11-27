import Product from "../../models/product";
import type { ProductDto } from "./product.dto";

const create = async (
  data: ProductDto & { manufacturer_id: string; company_name: string },
) => {
  return Product.create(data);
};

export const productRepository = {
  create,
};
