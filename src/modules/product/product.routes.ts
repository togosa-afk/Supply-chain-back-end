import express from 'express';
import { add } from './product.controller';
import { validate } from '../../middleware/validate.middleware';
import { productSchema } from './product.validation';
import { authenticateJWT } from '../../middleware/auth.middleware';

const router = express.Router();

router.post('/service/addproduct', authenticateJWT, validate(productSchema), add);


export default router;
