const User = require("../../models/user");
const bcrypt = require("bcrypt");
const passport = require("passport");

function authController() {
  const _getRedirectUrl = (req) => {
    return req.user.role === "admin" ? "/admin/orders" : "/customer/orders";
  };

  return {
    login(req, res) {
      res.render("auth/login");
    },
    postLogin(req, res, next) {
      // validation for login
      const { email, password } = req.body;
      if (!email || !password) {
        req.flash("error", "All Fields Are Require 🤦‍♂️ ");
        return res.redirect("/login");
      }

      passport.authenticate("local", (err, user, info) => {
        if (err) {
          req.flash("error", info.message);
          return next(err);
        }
        if (!user) {
          req.flash("error", info.message);
          return res.redirect("/login");
        }
        req.logIn(user, (err) => {
          if (err) {
            req.flash("error", info.message);
            return next(err);
          }
          return res.redirect(_getRedirectUrl(req));
        });
      })(req, res, next);
    },
    register(req, res) {
      res.render("auth/register");
    },

    async postRegister(req, res) {
      // Validation For the Registretion
      const { name, email, password, answer } = req.body;
      if (!name || !email || !password || !answer) {
        req.flash("error", "All Fields Are Require 🤦‍♂️ ");
        req.flash("name", name);
        req.flash("email", email);
        return res.redirect("/register");
      }

      try {
        const userExists = await User.exists({ email: email });
        if (userExists) {
          req.flash("error", "You Aleredy register👍");
          req.flash("name", name);
          req.flash("email", email);
          return res.redirect("/register");
        }

        const hashhedPassword = await bcrypt.hash(password, 10);
        const user = new User({
          name,
          email,
          answer,
          password: hashhedPassword,
        });
        await user.save();

        req.logIn(user, (err) => {
          if (err) {
            req.flash("error", "Something Went Wrong 🤷‍♂️");
            return res.redirect("/register");
          }
          return res.redirect("/");
        });
      } catch (err) {
        req.flash("error", "Something Went Wrong ");
        return res.redirect("/register");
      }
    },
    logout(req, res) {
      req.logout(function (err) {
        if (err) {
          return next(err);
        }
        return res.redirect("/login");
      });
    },

    //>>>>>>>>>>>>>>>>>>Forgot Password Functionality<<<<<<<<<<<<<<<<<<<<<<<
    forgot(req, res) {
      res.render("auth/forgotPassword");
    },
    async postforgot(req, res) {
      const { email, answer, newpassword } = req.body;

      try {
        // Check if the user with the given email and security answer exists in the database
        const user = await User.findOne({ email, answer: answer });
        if (!user) {
          req.flash("error", "Invalid email or security answer");
          return res.redirect("/forgotPassword");
        }

        // Hash the user's new password
        const hashedPassword = await bcrypt.hash(newpassword, 10);

        // Update the user's password
        user.password = hashedPassword;
        await user.save();

        // Redirect the user to the login page with a success message
        req.flash("success", "Your password has been updated");
        res.redirect("/login");
      } catch (err) {
        console.error(err);
        req.flash("error", "An error occurred. Please try again later.");
        res.redirect("/forgotPassword");
      }
    },
  };
}
module.exports = authController;
