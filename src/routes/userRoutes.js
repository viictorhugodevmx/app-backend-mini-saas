const express = require("express");
const { protect, authorize } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/me", protect, (req, res) => {

  res.json({
    user: req.user
  });

});

router.get(
  "/admin",
  protect,
  authorize("admin"),
  (req, res) => {

    res.json({
      message: "Zona admin",
      user: req.user
    });

  }
);

module.exports = router;