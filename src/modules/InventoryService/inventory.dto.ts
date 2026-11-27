// this for company
export interface InventoryComReq {
  product_id: string;
  quantity: number;
  reserved_quantity: number;
}
export interface InventoryMarReq{
  product_id: string;
  reserved_quantity: number;
}


export interface InventoryRes {
  id: string;
  product_id: string;
  quantity: number;
  reserved_quantity: number;
  created_at: Date;
}