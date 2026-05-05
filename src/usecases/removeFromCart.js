const repo = require("../repositories/cartRepository");

module.exports = async (userId, productId) => {
  const item = await repo.findOneItem(userId, productId);

  if (!item) throw new Error("Item not found");

  return await repo.remove(item);
};