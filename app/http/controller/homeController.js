const Menu = require("../../models/menu");

function homeController() {
  return {
    async index(req, res) {
      let query = {};
      if (req.query.size && req.query.size !== "all") {
        query.size = req.query.size;
      }
      if (req.query.vegNonveg && req.query.vegNonveg !== "all") {
        query.vegNonveg = req.query.vegNonveg;
      }
      const pizzas = await Menu.find(query);
      const page = req.query.page;
      return res.render("home", { pizzas, page: page });
    },
  };
}

module.exports = homeController;
