const add = require("../usecases/addToCart");
const getCart = require("../usecases/getCart");
const update = require("../usecases/updateCart");
const remove = require("../usecases/removeFromCart");

exports.add = async (req, res) => {
  try {
    const data = await add(req.body);
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.get = async (req, res) => {
  const data = await getCart(req.params.userId);
  res.json(data);
};

exports.update = async (req, res) => {
  try {
    const data = await update(
      req.body.userId,
      req.body.productId,
      req.body.quantity
    );
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const data = await remove(
      req.body.userId,
      req.body.productId
    );
    res.json(data);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};