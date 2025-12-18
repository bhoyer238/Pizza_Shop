function adminOrDeliveryBoy(req, res, next) {
  if (
    req.isAuthenticated() &&
    (req.user.role === "admin" || req.user.role === "deliveryboy")
  ) {
    return next();
  }
  return res.redirect("/");
}

module.exports = adminOrDeliveryBoy;
