import { Address } from "./identity/address";
import { User } from "./identity/user";
import { Category } from "./catalog/category";
import { Product } from "./catalog/product";
import { Inventory } from "./inventory/inventory";
import { InventoryMovement } from "./inventory/inventory-movement";
import { Order } from "./orders/order";
import { OrderItem } from "./orders/order-item";
import { LogisticsProvider } from "./logistics/logistics-provider";
import { Shipment } from "./logistics/shipment";
import { ShippingOffer } from "./logistics/shipping-offer";
import { TrackingEvent } from "./logistics/tracking-event";

Address.belongsTo(User, { foreignKey: "user_id", as: "user" });
Product.belongsTo(User, { foreignKey: "manufacturer_id", as: "manufacturer" });
Product.belongsTo(Category, { foreignKey: "category_id", as: "category" });
Inventory.belongsTo(Product, { foreignKey: "product_id", as: "product" });
InventoryMovement.belongsTo(Product, {
  foreignKey: "product_id",
  as: "product",
});
Order.belongsTo(User, { foreignKey: "merchant_id", as: "merchant" });
Order.belongsTo(User, { foreignKey: "manufacturer_id", as: "manufacturer" });
Order.belongsTo(Address, {
  foreignKey: "shipping_address_id",
  as: "shipping_address",
});
OrderItem.belongsTo(Order, { foreignKey: "order_id", as: "order" });
OrderItem.belongsTo(Product, { foreignKey: "product_id", as: "product" });
Shipment.belongsTo(Order, { foreignKey: "order_id", as: "order" });
Shipment.belongsTo(LogisticsProvider, {
  foreignKey: "logistics_provider_id",
  as: "logistics_provider",
});
Shipment.belongsTo(Address, {
  foreignKey: "pickup_address_id",
  as: "pickup_address",
});
Shipment.belongsTo(Address, {
  foreignKey: "delivery_address_id",
  as: "delivery_address",
});
ShippingOffer.belongsTo(Shipment, {
  foreignKey: "shipment_id",
  as: "shipment",
});
ShippingOffer.belongsTo(LogisticsProvider, {
  foreignKey: "logistics_provider_id",
  as: "logistics_provider",
});
TrackingEvent.belongsTo(Shipment, {
  foreignKey: "shipment_id",
  as: "shipment",
});

export { User, Address, Product, Category, Inventory, InventoryMovement, Order, OrderItem };
export { InventoryMovementType } from "./inventory/inventory-movement";
export { OrderStatus } from "./orders/order";
export { LogisticsProvider } from "./logistics/logistics-provider";
export { Shipment, ShipmentStatus } from "./logistics/shipment";
export { ShippingOffer, ShippingOfferStatus } from "./logistics/shipping-offer";
export { TrackingEvent } from "./logistics/tracking-event";
