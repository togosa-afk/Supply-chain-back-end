import { Response } from 'express';
import { inventoryService } from './inventory.service';
import { AuthRequest } from '../../middleware/auth.middleware';

const setInitialStock = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    await inventoryService.setInitialStock(req.body, userId);
    res.status(201).json({ message: 'Product added to inventory' });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'USER_NOT_FOUND') {
        res.status(404).json({ message: 'User not found' });
        return;
      }
      if (error.message.includes('ROLE') || error.message === 'UNAUTHORIZED') {
        res.status(403).json({ message: 'Forbidden inventory operation' });
        return;
      }
      if (error.message === 'PRODUCT_NOT_FOUND') {
        res.status(404).json({ message: 'Product not found' });
        return;
      }
      if (error.message === 'INVENTORY_ALREADY_EXISTS') {
        res.status(409).json({ message: 'Inventory already exists for this product' });
        return;
      }
      if (error.message === 'INVALID_INITIAL_QUANTITY') {
        res.status(400).json({ message: 'Quantity must be a non-negative integer' });
        return;
      }
    }
    console.error('[SET_INITIAL_STOCK ERROR]', error);
    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

const getAvailableStock = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    const productId = Array.isArray(req.params.productId)
      ? req.params.productId[0]
      : req.params.productId;
    if (!productId) {
      res.status(400).json({ message: 'productId is required' });
      return;
    }
    const available = await inventoryService.getAvailableStock(
      { product_id: productId, reserved_quantity: 0 },
      userId,
    );
    res.status(200).json({ available });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'ITEM_NOT_FOUND') {
        res.status(404).json({ message: 'Inventory not found for this product' });
        return;
      }
      if (error.message === 'YOU_MUST_BE_MERCHANT') {
        res.status(403).json({ message: 'Only merchants can check available stock' });
        return;
      }
    }
    console.error('[GET_AVAILABLE_STOCK ERROR]', error);
    res.status(500).json({
      message: 'Internal server error',
    });
  }
};

const reserveStock = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    const item = await inventoryService.reserveStock(req.body, userId);
    res.status(200).json({ inventory: item });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'ITEM_NOT_FOUND') {
        res.status(404).json({ message: 'Inventory not found for this product' });
        return;
      }
      if (error.message === 'CANNOT_RESERVE_QUANTITY') {
        res.status(409).json({ message: 'Requested quantity is not available' });
        return;
      }
      if (error.message === 'INVALID_RESERVE_QUANTITY') {
        res.status(400).json({ message: 'Reserved quantity must be greater than zero' });
        return;
      }
      if (error.message === 'YOU_MUST_BE_MERCHANT') {
        res.status(403).json({ message: 'Only merchants can reserve stock' });
        return;
      }
    }
    console.error('[RESERVE_STOCK ERROR]', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const releaseStock = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const item = await inventoryService.releaseStock(req.body);
    res.status(200).json({ inventory: item });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'ITEM_NOT_FOUND') {
        res.status(404).json({ message: 'Inventory not found for this product' });
        return;
      }
      if (error.message === 'CANNOT_RELEASE_QUANTITY') {
        res.status(409).json({ message: 'Release quantity exceeds reserved quantity' });
        return;
      }
      if (error.message === 'INVALID_RELEASE_QUANTITY') {
        res.status(400).json({ message: 'Release quantity must be greater than zero' });
        return;
      }
    }
    console.error('[RELEASE_STOCK ERROR]', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export { setInitialStock, getAvailableStock, reserveStock, releaseStock };