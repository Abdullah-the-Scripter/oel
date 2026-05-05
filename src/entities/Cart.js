const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Cart",
  tableName: "cart",
  columns: {
    id: { primary: true, type: "int", generated: true },
    quantity: { type: "int" }
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: true
    },
    product: {
      type: "many-to-one",
      target: "Product",
      joinColumn: true
    }
  }
});