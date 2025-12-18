const User = require("../../../models/user");

const changeUserRoleController = () => {
  const index = (req, res) => {
    try {
      res.render("admin/makeDeliveryBoy", { title: "Change User Role" });
    } catch (error) {
      console.error(error);
      req.flash("error", "Something Went Wrong");
    }
  };

  const update = async (req, res) => {
    try {
      const { userEmail, newRole } = req.body;

      // Check if a valid option was selected
      if (newRole === "--Select--") {
        req.flash("error", "Please Select The User Role");
        return res.redirect("/admin/makeDeliveryBoy");
      }

      // Find the user by email and update their role
      const user = await User.findOneAndUpdate(
        { email: userEmail },
        { role: newRole },
        { new: true }
      );
      if (!user) {
        req.flash("error", "This User Is Not Exist 👎");
      } else {
        req.flash("success", "The User Upadated Successfully 🎉");
      }

      res.redirect("/admin/makeDeliveryBoy");
    } catch (error) {
      console.error(error);
      req.flash("error", "Something Went Wrong ");
    }
  };

  return {
    index,
    update,
  };
};

module.exports = changeUserRoleController;
