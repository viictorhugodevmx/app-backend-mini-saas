const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {

  try {

    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        message: "No autorizado"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "devsecret"
    );

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "Usuario no válido"
      });
    }

    req.user = user;

    next();

  } catch (error) {

    res.status(401).json({
      message: "Token inválido"
    });

  }

};

const authorize = (...roles) => {

  return (req, res, next) => {

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "No tienes permisos para esta acción"
      });
    }

    next();

  };

};

module.exports = {
  protect,
  authorize
};