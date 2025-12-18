const Menu = require("../../../models/menu");

function pizzaInfoController() {
  return {
    async index(req, res) {
      const pizza = await Menu.findById(req.params.pizzaId);
      res.render("customer/showPizzaInfo", { pizza });
    },
  };
}

module.exports = pizzaInfoController;
