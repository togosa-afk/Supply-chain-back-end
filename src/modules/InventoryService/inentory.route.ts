import express from 'express';
import { inventorySchema, inventoryAdjustmentSchema } from './invetory.validation';
import { getAvailableStock, reserveStock, releaseStock, setInitialStock } from './inventory.controller';
import { validate } from '../../middleware/validate.middleware';
import { authenticateJWT } from '../../middleware/auth.middleware';

const router = express.Router();

router.post('/inventory', authenticateJWT, validate(inventorySchema), setInitialStock);
router.get('/inventory/:productId/available', authenticateJWT, getAvailableStock);
router.post('/inventory/reserve', authenticateJWT, validate(inventoryAdjustmentSchema), reserveStock);
router.post('/inventory/release', authenticateJWT, validate(inventoryAdjustmentSchema), releaseStock);

export default router;