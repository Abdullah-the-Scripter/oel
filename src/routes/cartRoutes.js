const express = require("express");
const router = express.Router();
const c = require("../controllers/cartController");

router.post("/cart", c.add);
router.get("/cart/:userId", c.get);
router.put("/cart", c.update);
router.delete("/cart", c.remove);

module.exports = router;