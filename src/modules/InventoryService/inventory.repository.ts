import { Transaction } from "sequelize";
import sequelize from "../../db";
import { Inventory } from "../../models";
import { InventoryComReq, InventoryMarReq } from "./inventory.dto";

const findByID = async (id: string) => {
  return Inventory.findOne({ where: { product_id: id } });
};

const create = async (data: InventoryComReq) => {
  return Inventory.create({
    ...data,
    reserved_quantity: 0,
  });
};

const getAvailable = async (productId: string) => {
  const item = await findByID(productId);
  return item ? item.quantity - item.reserved_quantity : null;
};

const reserveStock = async (data: InventoryMarReq) =>
  sequelize.transaction(async (transaction: Transaction) => {
    const item = await Inventory.findOne({
      where: { product_id: data.product_id },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!item) throw new Error("ITEM_NOT_FOUND");

    const available = item.quantity - item.reserved_quantity;
    if (data.reserved_quantity <= 0) {
      throw new Error("INVALID_RESERVE_QUANTITY");
    }
    if (data.reserved_quantity > available) {
      throw new Error("CANNOT_RESERVE_QUANTITY");
    }

    item.reserved_quantity += data.reserved_quantity;
    await item.save({ transaction });
    return item;
  });

const releaseStock = async (data: InventoryMarReq) =>
  sequelize.transaction(async (transaction: Transaction) => {
    const item = await Inventory.findOne({
      where: { product_id: data.product_id },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });

    if (!item) throw new Error("ITEM_NOT_FOUND");
    if (data.reserved_quantity <= 0) {
      throw new Error("INVALID_RELEASE_QUANTITY");
    }
    if (data.reserved_quantity > item.reserved_quantity) {
      throw new Error("CANNOT_RELEASE_QUANTITY");
    }

    item.reserved_quantity -= data.reserved_quantity;
    await item.save({ transaction });
    return item;
  });

export const inventoryRepository = {
  findByID,
  create,
  getAvailable,
  reserveStock,
  releaseStock,
};
