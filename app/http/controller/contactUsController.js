function contactUsController() {
  return {
    index(req, res) {
      res.render("customer/contactUs");
    },
    about(req, res) {
      res.render("customer/aboutUs");
    },
  };
}

module.exports = contactUsController;
