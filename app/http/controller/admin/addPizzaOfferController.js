const Offer = require("../../../models/offer");

function addPizzaOfferController() {
  return {
    async index(req, res) {
      res.render("admin/addPizzaOffer");
    },
    async create(req, res) {
      try {
        const { name, image, price, size, discountedValue, vegNonveg } =
          req.body;

        if (
          !name ||
          !price ||
          !size ||
          !image ||
          !discountedValue ||
          !vegNonveg
        ) {
          throw new Error("Please provide all required fields");
        }
        const newOfferPizza = new Offer({
          name,
          image,
          price,
          discountedValue,
          vegNonveg,
          size,
        });
        await newOfferPizza.save();
        req.flash("success_msg", "New pizza added successfully!");
        res.redirect("/admin/addPizzaOffer");
      } catch (err) {
        req.flash("error_msg", "An error occurred while adding new pizza.");
        console.error(err);
        res.redirect("/admin/addPizzaOffer");
      }
    },
    async showdelete(req, res) {
      const Offers = await Offer.find();
      res.render("admin/deleteOffer", { Offers });
    },

    delete(req, res) {
      Offer.findByIdAndDelete({ _id: req.params.id }, req.body, (err, docs) => {
        if (err) {
          console.log("error");
        } else {
          res.redirect("/");
        }
      });
    },
  };
}
module.exports = addPizzaOfferController;
