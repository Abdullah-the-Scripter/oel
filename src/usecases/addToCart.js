const repo = require("../repositories/cartRepository");

module.exports = async ({ userId, productId, quantity }) => {
  return await repo.add({
    user: { id: userId },
    product: { id: productId },
    quantity
  });
};