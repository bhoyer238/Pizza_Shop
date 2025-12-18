function cartController() {
  return {
    index(req, res) {
      res.render("customer/cartPage");
    },
    update(req, res) {
      if (!req.session.cart) {
        req.session.cart = {
          items: {},
          totalQty: 0,
          totalPrice: 0,
        };
      }
      let cart = req.session.cart;
      if (!cart.items[req.body._id]) {
        cart.items[req.body._id] = {
          item: req.body,
          qty: 1,
        };
        cart.totalQty = cart.totalQty + 1;
        cart.totalPrice = cart.totalPrice + req.body.price;
      } else {
        cart.items[req.body._id].qty = cart.items[req.body._id].qty + 1;
        cart.totalQty = cart.totalQty + 1;
        cart.totalPrice = cart.totalPrice + cart.items[req.body._id].item.price;
      }
      return res.json({ totalQty: req.session.cart.totalQty });
    },

    // Delete Button Work
    deleteCartItem(req, res) {
      const itemId = req.params.pizzaId;
      try {
        if (!req.session.cart) {
          return res.redirect("/cart");
        }
        let cart = req.session.cart;
        if (!cart.items[itemId]) {
          return res.redirect("/cart");
        }
        let item = cart.items[itemId];
        cart.totalQty -= item.qty;
        cart.totalPrice -= item.qty * item.item.price;
        delete cart.items[itemId];
        req.session.save();
        return res.json({ totalQty: req.session.cart.totalQty });
      } catch (err) {
        console.log(err);
        return res.redirect("/cart");
      }
    },
  };
}

module.exports = cartController;
