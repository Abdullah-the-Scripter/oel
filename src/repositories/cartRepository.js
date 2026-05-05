const { AppDataSource } = require("../config/data-source");

const repo = () => AppDataSource.getRepository("Cart");

exports.add = (data) => repo().save(data);

exports.findByUser = (userId) =>
  repo().find({
    where: { user: { id: userId } },
    relations: ["product"]
  });

exports.findOneItem = (userId, productId) =>
  repo().findOne({
    where: {
      user: { id: userId },
      product: { id: productId }
    },
    relations: ["product"]
  });

exports.update = (cart) => repo().save(cart);

exports.remove = (cart) => repo().remove(cart);