import {z} from "zod";

export const inventorySchema = z.object({
    product_id : z.string().uuid({message: "Invalid product_id format"}),
    quantity : z.number().int({message: "Quantity must be an integer"}).nonnegative({message: "Quantity cannot be negative"}),
    reserved_quantity : z.number().int({message: "Reserved quantity must be an integer"}).nonnegative({message: "Reserved quantity cannot be negative"}),
})