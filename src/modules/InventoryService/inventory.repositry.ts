import { da, ne } from "zod/locales";
import { Inventory } from "../../models";
import {InventoryComReq, InventoryMarReq } from '../InventoryService/inventory.dto'

const findByID = async (id: string) =>{
  return Inventory.findOne({where:{id}})
}
// this method just available for companies
const setInitialStock = async (data: InventoryComReq ) => {
  return Inventory.create(data)
}

const getAvailableStock = async (id:string) => {
  const item = await Inventory.findOne({where:{id}})
  if(!item){
    throw new Error('ITEM_NOT_FOUND')
  }
  const available = item.quantity - item.reserved_quantity
  return available
}

const reserveStock = async (data:InventoryMarReq ) =>{

  const id = data.product_id
  const item = await Inventory.findOne({where:{id}})

  if(!item){
    throw new Error("ITEM_NOT_FOUND")
  }
    
  if(item.quantity < data.reserved_quantity  ){
    throw new Error("CANNOT_RESERVE_QUANTITY")
  }

  const reserved = data.reserved_quantity + item.reserved_quantity

  // const [updated] = await Inventory.update({}, {where:{id}})

}

const releaseStock = async (data:InventoryMarReq ) => {
  const id = data.product_id
  const item = await Inventory.findOne({where:{id}})

  if(!item){
    throw new Error("ITEM_NOT_FOUND")
  }
    
  if(item.quantity < data.reserved_quantity  ){
    throw new Error("CANNOT_RESERVE_QUANTITY")
  }

  const released = item.reserved_quantity - data.reserved_quantity

}
