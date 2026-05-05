const repo = require("../repositories/cartRepository");

module.exports = async (userId) => {
  const items = await repo.findByUser(userId);

  let total = 0;
  items.forEach(i => {
    total += i.quantity * i.product.price;
  });

  return { items, total };
};