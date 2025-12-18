const Menu = require("../../../models/menu");
const mongoose = require("mongoose");
mongoose.set("strictQuery", false);

function updatePizzController() {
  return {
    async index(req, res) {
      const Menus = await Menu.find();
      res.render("admin/pizzaInfoUpdate", { Menus: Menus });
    },
    update(req, res) {
      Menu.findByIdAndUpdate({ _id: req.params.id }, req.body, (err, docs) => {
        if (err) {
          console.log("err");
        } else {
          res.redirect("/");
        }
      });
    },
    show(req, res) {
      Menu.findOneAndUpdate(
        { _id: req.params.id },
        req.body,
        { new: true },
        (err, docs) => {
          if (err) {
            console.log("Cant Upadate Your Data");
          } else {
            res.render("admin/pizzaInfoEdit", { Menudata: docs });
          }
        }
      );
    },
    delete(req, res) {
      Menu.findByIdAndDelete({ _id: req.params.id }, req.body, (err, docs) => {
        if (err) {
          console.log("error");
        } else {
          res.redirect("/");
        }
      });
    },
  };
}
module.exports = updatePizzController;
