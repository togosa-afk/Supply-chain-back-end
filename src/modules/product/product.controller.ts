import { Response } from "express";
import { productService } from "./product.service";
import { AuthRequest } from "../../middleware/auth.middleware";

const isDev = process.env.NODE_ENV !== "production";

export const add = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.id;
    if (!userId) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const product = await productService.add(userId, req.body);
    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "USER_NOT_FOUND") {
      res.status(404).json({ message: "User not found" });
    } else if (
      error instanceof Error &&
      error.message === "CAN'T_ADD_PRODUCTS_WITH_THIS_ROLE"
    ) {
      res.status(403).json({ message: "Cannot add products with this role" });
    } else {
      console.error("[ADD_PRODUCT ERROR]", error);
      res.status(500).json({
        message: "Internal server error",
        ...(isDev && {
          error: error instanceof Error ? error.message : String(error),
        }),
        ...(isDev && error instanceof Error && { stack: error.stack }),
      });
    }
  }
};

export const remove = async (req:AuthRequest , res: Response) => {
  try {
    // improve the logic to get productId from params or body, 
    // and also check if the user is authorized to delete the product
    // and remove usr info from body if present, as it should not be sent in the request body for deletion
    const userId = req.user?.id;

    if (!userId) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    const productId = req.body?.product_id

    if (!productId) {
      res.status(400).json({ message: "product_id is required" });
      return;
    }

    await productService.remove(productId, userId);

    res.status(200).json({
      message: "Deleted",
    });
  } catch (error) {
    if (error instanceof Error && error.message === "USER_NOT_FOUND") {
      res.status(404).json({ message: "User not found" });
    } else if (
      error instanceof Error &&
      error.message === "PRODUCT_NOT_FOUND"
    ) {
      res.status(404).json({ message: "PRODUCT_NOT_FOUND" });
    } else if (error instanceof Error && error.message === "UNAUTHORIZED") {
      res.status(403).json({ message: "UNAUTHORIZED" });
    } else {
      console.error("[REMOVE_PRODUCT ERROR]", error);
      res.status(500).json({
        message: "Internal server error",
      });
    }
  }
};
