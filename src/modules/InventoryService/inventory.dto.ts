export interface InventoryComReq {
  product_id: string;
  quantity: number;
}

export interface InventoryMarReq {
  product_id: string;
  reserved_quantity: number;
}


export interface InventoryDto {
  id: string;
  product_id: string;
  quantity: number;
  reserved_quantity: number;
  created_at: Date;
}