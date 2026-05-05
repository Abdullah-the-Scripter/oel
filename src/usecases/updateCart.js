const repo = require("../repositories/cartRepository");

module.exports = async (userId, productId, quantity) => {
  const item = await repo.findOneItem(userId, productId);

  if (!item) throw new Error("Item not found");

  item.quantity = quantity;

  return await repo.update(item);
};