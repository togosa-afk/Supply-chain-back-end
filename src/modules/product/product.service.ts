import { productRepository } from "./product.repository";
import type { ProductDto, ProductResponseDto } from "./product.dto";
import { userRepository } from "../auth/auth.repository";
import { UserRole } from "../auth/auth.types";

const add = async (
  userId: string,
  data: ProductDto,
): Promise<ProductResponseDto> => {
  const existing = await userRepository.findById(userId);

  if (!existing) throw new Error("USER_NOT_FOUND");

  if (existing.role !== UserRole.MANUFACTURER) {
    throw new Error("CAN'T_ADD_PRODUCTS_WITH_THIS_ROLR");
  }

  const product = await productRepository.create({
    ...data,
    manufacturer_id: existing.id,
    company_name: existing.name,
  });

  return {
    id: product.id,
    name: product.name,
    manufacturer_id: product.manufacturer_id,
    minimum_order_quantity: product.minimum_order_quantity,
    maximum_order_quantity: product.maximum_order_quantity,
    img_url: product.img_url,
    is_active: product.is_active,
    created_at: new Date(product.created_at),
  };
};

export const productService = {
  add,
};
