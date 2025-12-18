const Order = require("../../../models/order");
const User = require("../../../models/user");
const Shop = require("../../../models/shopMap");
const Menue = require("../../../models/menu");

function orderInfoController() {
  return {
    async index(req, res) {
      try {
        const orders = await Order.find();
        const totalOrders = orders.length;
        const completedOrders = orders.filter(
          (order) => order.status === "completed"
        ).length;
        const pendingOrder = orders.filter(
          (order) => order.status === "order_placed"
        ).length;
        const allusers = User.length;
        const allshops = Shop.length;

        // Calculate the total income
        let totalIncome = 0;
        orders
          .filter((order) => order.status === "completed")
          .forEach((order) => {
            const items = order.items;
            for (const itemId in items) {
              totalIncome += items[itemId].item.price * items[itemId].qty;
            }
          });

        // Count the number of each pizza sold to the customer
        const pizzaCounts = {};
        orders.forEach((order) => {
          const items = order.items;
          for (const itemId in items) {
            const pizzaId = items[itemId].item._id.toString();
            if (pizzaCounts[pizzaId]) {
              pizzaCounts[pizzaId] += items[itemId].qty;
            } else {
              pizzaCounts[pizzaId] = items[itemId].qty;
            }
          }
        });

        // Retrieve the pizza names from the menu
        const pizzas = await Menue.find({
          _id: { $in: Object.keys(pizzaCounts) },
        });
        const pizzaData = pizzas.map((pizza) => {
          return {
            name: pizza.name,
            count: pizzaCounts[pizza._id.toString()],
          };
        });

        // Group orders by month and count them
        const ordersByMonth = orders.reduce((acc, order) => {
          const month = new Date(order.createdAt).toLocaleString("default", {
            month: "short",
          });
          acc[month] = acc[month] ? acc[month] + 1 : 1;
          return acc;
        }, {});

        res.render("admin/orderInfo", {
          totalOrders,
          completedOrders,
          pendingOrder,
          allusers,
          ordersByMonth,
          allshops,
          pizzaData,
          totalIncome,
        });
      } catch (error) {
        console.log(error);
      }
    },
  };
}

module.exports = orderInfoController;
