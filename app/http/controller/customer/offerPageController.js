const Offer = require("../../../models/offer");

function offerPageController() {
  return {
    async index(req, res) {
      try {
        const pizzas = await Offer.find();
        res.render("customer/offer", { pizzas });
      } catch (err) {
        console.error(err);
        res.status(500).send("Internal Server Error");
      }
    },
  };
}

module.exports = offerPageController;
