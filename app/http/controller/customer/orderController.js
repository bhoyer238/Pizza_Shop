const Order = require("../../../models/order");
const moment = require("moment");
const { then } = require("laravel-mix");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

function orderController() {
  return {
    async store(req, res) {
      // Validate the request
      const { phone, address, paymentType } = req.body;
      if (!phone || !address) {
        return res.status(422).json({ message: "All fields are required." });
      }
      // Create a new order
      const order = new Order({
        customerId: req.user._id,
        items: req.session.cart.items,
        phone: phone,
        address: address,
        paymentType: paymentType,
      });

      try {
        // Update payment status based on payment type
        if (paymentType === "card") {
          order.paymentStatus = true;
        } else {
          order.paymentStatus = false;
        }

        // Create payment intent
        const paymentIntent = await stripe.paymentIntents.create({
          amount: req.session.cart.totalPrice * 100,
          currency: "inr",
          payment_method_types: ["card"],
          metadata: { orderId: order._id.toString() },
        });
        const clientSecret = paymentIntent.client_secret;

        // Save the order
        await order.save();
        delete req.session.cart;

        // Return client secret and order ID
        return res.json({
          clientSecret: clientSecret,
          orderId: order._id.toString(),
          message: "Order Placed Successful.",
        });
      } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Something went wrong" });
      }
    },

    async index(req, res) {
      const orders = await Order.find({ customerId: req.user._id }, null, {
        sort: { createdAt: -1 },
      });
      res.header("Cache-Control", "no-store");
      res.render("customer/orders", { orders: orders, moment: moment });
    },

    async show(req, res) {
      const order = await Order.findById(req.params.id);
      // Authorization
      if (req.user._id.toString() === order.customerId.toString()) {
        return res.render("customer/singleOrder", { order });
      }
      return res.redirect("/");
    },
  };
}

module.exports = orderController;
