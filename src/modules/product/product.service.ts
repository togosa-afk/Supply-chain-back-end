import { productRepository } from "./product.repository";
import type { ProductReqDto, ProductResDto } from "./product.dto";
import { userRepository } from "../auth/auth.repository";
import { UserRole } from "../auth/auth.types";
import { Product } from "../../models";

const add = async (userId: string, data: ProductReqDto): Promise<ProductResDto> => {
  const existing = await userRepository.findById(userId);

  if (!existing) throw new Error("USER_NOT_FOUND");

  if (existing.role !== UserRole.MANUFACTURER) {
    throw new Error("CAN'T_ADD_PRODUCTS_WITH_THIS_ROLE");
  }

  const product = await productRepository.create({
    ...data,
    manufacturer_id: existing.id,
  });

  return {
    id: product.id,
    name: product.name,
    manufacturer_id: product.manufacturer_id,
    minimum_order_quantity:product.minimum_order_quantity,
    maximum_order_quantity:product.maximum_order_quantity,
    img_url: product.img_url,
    is_active: product.is_active,
    created_at:product.created_at
  };
};
// issue: we can't know product id if user have more than one product
const remove = async (product_id:string ,userId: string):Promise<string> => {
  
  const existing = await userRepository.findById(userId);
  
  if(!existing){
    throw new Error("USER_NOT_FOUND")
  }

  const findProduct = await productRepository.findById(product_id)



  if(!findProduct){
    throw new Error("PRODUCT_NOT_FOUND")
  }
  
  if(findProduct.manufacturer_id !== existing.id || existing.role !== UserRole.MANUFACTURER){
    throw new Error("UNAUTHORIZED")
  }

  await productRepository.remove(product_id)

  return("product was deleted")

};

const update = async (id: string, userId: string):Promise<string> => {
  const existing = await userRepository.findById(userId);
  
  if(!existing){
    throw new Error("USER_NOT_FOUND")
  }

  const findProduct = await Product.findOne({where:{id}})

  if(!findProduct){
    throw new Error("PRODUCT_NOT_FOUND")
  }
  
  if(findProduct.manufacturer_id !== existing.id){
    throw new Error("UNAUTHORIZED")
  }

  return("Product information updated")
}

export const productService = {
  add,
  remove,
  update
};
