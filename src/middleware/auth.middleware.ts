import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import {globalRole} from '../modules/auth/auth.types'
export interface AuthRequest extends Request {
  user?: { id: string; email: string,role:globalRole };
}

export interface ProductAuthReq extends Request {
  user?: { id: string,role:globalRole },
  product?: {product_id:string, is_active:boolean}
}

export const authenticateJWT = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Authorization header required' });
    return;
  }

  const token = header.split(' ')[1];

  try {
    const payload = jwt.verify(token, env.jwtSecret as string) as {
      id: string;
      email: string;
      role: globalRole
    };
    req.user = { id: payload.id, email: payload.email, role: payload.role };
    next();
  } catch (err) {
    res.status(403).json({ message: 'Invalid or expired token' });
    return;
  }

};
