const map = require("../../../models/shopMap");

function pizzaShopMapController() {
  return {
    async index(req, res) {
      const maps = await map.find();
      res.render("customer/shopsMap", { maps });
    },
  };
}

module.exports = pizzaShopMapController;
