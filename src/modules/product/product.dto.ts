// --- Input DTOs ---
export interface ProductDto {
  name: string;
  minimum_order_quantity: number;
  maximum_order_quantity: number;
  img_url: string;
  category_id: string;
  unit_price: number;
}

// --- Output DTOs ---
export interface ProductResponseDto {
  id: string;
  name: string;
  manufacturer_id: string;
  minimum_order_quantity: number;
  maximum_order_quantity: number;
  img_url: string;
  is_active: boolean;
  created_at: Date;
}
