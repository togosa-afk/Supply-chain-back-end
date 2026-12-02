import { inventoryRepository } from "./inventory.repository";
import { Product } from "../../models";
import { InventoryComReq, InventoryMarReq } from "./inventory.dto";
import { UserRole } from "../auth/auth.types";
import { userRepository } from "../auth/auth.repository";

const setInitialStock = async (data: InventoryComReq, userId: string): Promise<string> => {
  const existing = await userRepository.findById(userId);
  if (!existing) throw new Error("USER_NOT_FOUND");
  if (existing.role !== UserRole.MANUFACTURER) {
    throw new Error("CAN'T_ADD_PRODUCTS_TO_INVENTORY_WITH_THIS_ROLE");
  }

  if (!Number.isInteger(data.quantity) || data.quantity < 0) {
    throw new Error("INVALID_INITIAL_QUANTITY");
  }

  const product = await Product.findByPk(data.product_id);
  if (!product) throw new Error("PRODUCT_NOT_FOUND");
  if ((product as { manufacturer_id: string }).manufacturer_id !== existing.id) {
    throw new Error("UNAUTHORIZED");
  }

  const existingInventory = await inventoryRepository.findByID(data.product_id);
  if (existingInventory) throw new Error("INVENTORY_ALREADY_EXISTS");

  await inventoryRepository.create(data);
  return "Product added to inventory";
};

const getAvailableStock = async (data: InventoryMarReq, userId: string) => {
  const existing = await userRepository.findById(userId);
  if (!existing) throw new Error("USER_NOT_FOUND");
  if (existing.role !== UserRole.MERCHANT) throw new Error("YOU_MUST_BE_MERCHANT");

  const available = await inventoryRepository.getAvailable(data.product_id);
  if (available === null) throw new Error("ITEM_NOT_FOUND");
  return available;
};

const reserveStock = async (data: InventoryMarReq, userId: string) => {
  const existing = await userRepository.findById(userId);
  if (!existing) throw new Error("USER_NOT_FOUND");
  if (existing.role !== UserRole.MERCHANT) throw new Error("YOU_MUST_BE_MERCHANT");
  return inventoryRepository.reserveStock(data);
};

const releaseStock = async (data: InventoryMarReq) =>
  inventoryRepository.releaseStock(data);

export const inventoryService = {
  setInitialStock,
  getAvailableStock,
  reserveStock,
  releaseStock,
};
