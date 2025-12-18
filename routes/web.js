// Controller
const homeController = require("../app/http/controller/homeController");
const authController = require("../app/http/controller/authController");
const cartController = require("../app/http/controller/customer/cartController");
const orderController = require("../app/http/controller/customer/orderController");
const adminOrderController = require("../app/http/controller/admin/orderController");
const statusController = require("../app/http/controller/admin/statusController");
const addNewPizzController = require("../app/http/controller/admin/addNewPizza");
const contactUsController = require("../app/http/controller/contactUsController");
const updatePizzController = require("../app/http/controller/admin/updatePizzaController");
const pizzaShopMapController = require("../app/http/controller/customer/pizzaShopMapController");
const pizzaInfoController = require("../app/http/controller/customer/pizzaInfoController");
const orderInfoController = require("../app/http/controller/admin/orderInfoController");
const changeUserRoleController = require("../app/http/controller/admin/addDeliveryBoyController");
const offerPageController = require("../app/http/controller/customer/offerPageController");
const addPizzaOfferController = require("../app/http/controller/admin/addPizzaOfferController");

// Middlewares
const admin = require("../app/http/middlewares/admin");
const adminOrDeliveryBoy = require("../app/http/middlewares/admin");
const guest = require("../app/http/middlewares/guest");
const auth = require("../app/http/middlewares/auth");

// Routes
function initRoutes(app) {
  app.get("/", homeController().index);

  // For The Login And Logout
  app.get("/login", guest, authController().login);
  app.post("/login", authController().postLogin);
  app.get("/register", guest, authController().register);
  app.post("/register", authController().postRegister);
  app.post("/logout", authController().logout);
  app.get("/forgotPassword", authController().forgot);
  app.post("/forgotPassword", authController().postforgot);

  // for cart page
  app.get("/cart", cartController().index);
  app.post("/update-cart", cartController().update);
  app.post("/:pizzaId/delete", cartController().deleteCartItem);

  // For the custome cart item save in data base & show user single page order status
  app.post("/orders", auth, orderController().store);
  app.get("/customer/orders", auth, orderController().index);
  app.get("/customer/orders/:id", auth, orderController().show);

  // For Customer Page
  app.get("/customer/contactUs", contactUsController().index);
  app.get("/customer/aboutUs", contactUsController().about);

  // For The Offer Page
  app.get("/customer/offer", offerPageController().index);

  // Admin Routes
  // app.get("/admin/orders", admin, adminOrderController().index);
  app.get("/admin/orders", adminOrDeliveryBoy, adminOrderController().index);
  app.post("/admin/order/status", admin, statusController().update);
  app.get("/admin/pizzaUpadate", admin, addNewPizzController().index);
  app.post("/admin/pizza/add", admin, addNewPizzController().create);
  app.get("/admin/pizzaInfoUpdate", admin, updatePizzController().index);
  app.get("/admin/pizzaInfoEdit/:id", admin, updatePizzController().show);
  app.post("/admin/pizzaInfoEdit/:id", admin, updatePizzController().update);
  app.get("/admin/pizzaInfodelete/:id", admin, updatePizzController().delete);
  app.get("/admin/orderInfo", admin, orderInfoController().index);
  // Admin DeliveryBoy routes
  app.get("/admin/makeDeliveryBoy", admin, changeUserRoleController().index);
  app.post("/admin/makeDeliveryBoy", admin, changeUserRoleController().update);
  // Admin Pizza Ofer routes
  app.get("/admin/addPizzaOffer", admin, addPizzaOfferController().index);
  app.post("/admin/addPizzaOffer", admin, addPizzaOfferController().create);
  app.get("/admin/deleteOffer", admin, addPizzaOfferController().showdelete);
  app.get("/admin/deleteOffer/:id", admin, addPizzaOfferController().delete);

  // Show Pizza Shops On Map
  app.get("/customer/shopsMap", pizzaShopMapController().index);

  // Pizza Information
  app.get("/customer/showPizzaInfo/:pizzaId", pizzaInfoController().index);
}

module.exports = initRoutes;
