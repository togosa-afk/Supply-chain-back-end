// import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
// import supertest from "supertest";
// import { createApp } from "../../src/app";
// import sequelize from "../../src/db";
// import { User } from "../../src/models";
// import { UserRole } from "../../src/modules/auth/auth.types";

// const app = createApp();
// const api = supertest(app);
// const validRegisterUser = {
//   email: "test@example.com",
//   name: "mohammed",
//   password: "123456789",
//   role: UserRole.MANUFACTURER,
// };

// const validLoginUser = {
//   email: "login_test@example.com",
//   name: "mohammed",
//   password: "123456789",
//   role: UserRole.MANUFACTURER,
// };
// const validProduct = {
//   name: "test product",
//   minimum_order_quantity: 300,
//   maximum_order_quantity: 400,
//   img_url: "https://example.com",
//   category_id: "123",
//   unit_price: "dollar",
//   sku: "#BD-1230",
//   description: "here some test description",
//   is_active: true,
//   currency: "30",
// };

// describe("product test", () => {
//   beforeAll(async () => {
//     await sequelize.sync();
//   });

//   beforeEach(async () => {
//     await User.destroy({ where: { email: validRegisterUser.email } });
//   });

//   afterAll(async () => {
//     await User.destroy({ where: { email: validRegisterUser.email } });
//     await sequelize.close();
//   });

//   it("create true product", async () => {
//     const registerRes = await api
//       .post("/api/auth/register")
//       .send(validRegisterUser);
//     const loginRes = await api.post("/api/auth/login").send(validLoginUser);

    
//   });
// });
