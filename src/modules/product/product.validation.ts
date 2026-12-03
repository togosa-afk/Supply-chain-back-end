import { z } from "zod";

// Product validation
export const productSchema = z
  .object({
    name: z.string().min(3, "name is required"),
    minimum_order_quantity: z.number().positive(),
    maximum_order_quantity: z.number().positive(),
    img_url: z.url(),
    category_id: z.string().min(1, "category_id is required"),
    unit_price: z.string().min(1, "sku is required"),
    sku: z.string().min(1, "sku is required"),
    description: z.string().min(1, "description is required"),
    is_active: z.boolean().default(true),
    currency: z.string(),  
  })
  .refine(
    (data) => data.minimum_order_quantity <= data.maximum_order_quantity,
    {
      message:
        "minimum_order_quantity must be less than or equal to maximum_order_quantity",
      path: ["minimum_order_quantity"],
    },
  );
