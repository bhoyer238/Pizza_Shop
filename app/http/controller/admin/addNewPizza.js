const Menu = require("../../../models/menu");
const mongoose = require("mongoose");
mongoose.set("strictQuery", false);

function addNewPizzController() {
  return {
    index(req, res) {
      res.render("admin/pizzaUpadate");
    },
    async create(req, res) {
      try {
        const { name, image, price, size, pizzaInfo, vegNonveg } = req.body;
        // validate the required fields
        if (!name || !price || !size || !image || !pizzaInfo || !vegNonveg) {
          throw new Error("Please provide all required fields");
        }
        const newPizza = new Menu({
          name,
          image,
          price,
          pizzaInfo,
          vegNonveg,
          size,
        });
        await newPizza.save();
        req.flash("success_msg", "New pizza added successfully!");
        res.redirect("/admin/pizzaUpadate");
      } catch (err) {
        req.flash("error_msg", "An error occurred while adding new pizza.");
        console.error(err);
        res.redirect("/admin/pizzaUpadate");
      }
    },
  };
}

module.exports = addNewPizzController;
