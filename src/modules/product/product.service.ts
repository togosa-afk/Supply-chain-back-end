import { productRepository } from "./product.repository";
import type { ProductReqDto } from "./product.dto";
import { userRepository } from "../auth/auth.repository";
import { UserRole } from "../auth/auth.types";
import { Product } from "../../models";

const add = async (userId: string, data: ProductReqDto): Promise<string> => {
  const existing = await userRepository.findById(userId);

  if (!existing) throw new Error("USER_NOT_FOUND");

  if (existing.role !== UserRole.MANUFACTURER) {
    throw new Error("CAN'T_ADD_PRODUCTS_WITH_THIS_ROLE");
  }

  const product = await productRepository.create({
    ...data,
    manufacturer_id: existing.id,
  });

  return "product was added";
};

const remove = async (id: string, userId: string):Promise<string> => {
  const existing = await userRepository.findById(userId);
  
  if(!existing){
    throw new Error("USER_NOT_FOUND")
  }

  const findProduct = await productRepository.findById(id)

  if(!findProduct){
    throw new Error("PRODUCT_NOT_FOUND")
  }
  
  if(findProduct.manufacturer_id !== existing.id){
    throw new Error("UNAUTHORIZED")
  }

  productRepository.remove(id)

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
