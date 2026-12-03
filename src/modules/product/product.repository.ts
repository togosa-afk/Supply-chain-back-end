import Product from "../../models/product";
import type { ProductReqDto } from "./product.dto";

const create = async ( data: ProductReqDto) => {
  return Product.create(data);
};

const findById= async (id:string) =>{
  return Product.findByPk(id)
}

const findByManufacturer = async (id:string) =>{
  return Product.findOne({where:{manufacturer_id:id}})
}

const remove = async (id:string) =>{
  return Product.destroy({where:{id}})
}

export const productRepository = {
  create,
  findById,
  remove,
  findByManufacturer
};
