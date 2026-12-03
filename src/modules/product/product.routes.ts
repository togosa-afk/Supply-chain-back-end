import express from 'express';
import { add,remove } from './product.controller';
import { validate } from '../../middleware/validate.middleware';
import { productSchema } from './product.validation';
import { authenticateJWT } from '../../middleware/auth.middleware';

const router = express.Router();

router.post('/service/product/crate', authenticateJWT, validate(productSchema), add);
router.delete('/service/product/remove/:productId', authenticateJWT, remove);
router.delete('/service/product/remove', authenticateJWT, remove);


export default router;
