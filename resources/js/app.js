import axios from "axios";
import Noty from "noty";
import moment from "moment";
import { initAdmin } from "./admin";
import { initStrip } from "./stripe";
import { initMap } from "./map";

let addToCart = document.querySelectorAll(".add-to-cart");
let cartCounter = document.querySelector("#cartCounter");
function updateCart(pizza) {
  axios
    .post("/update-cart", pizza)
    .then((res) => {
      cartCounter.innerText = res.data.totalQty;

      new Noty({
        type: "success",
        timeout: 1000,
        text: "Iteam Add To Cart",
        progressBar: false,
      }).show();
    })
    .catch((err) => {
      new Noty({
        type: "error",
        timeout: 1000,
        text: "Somethig Went Wrong",
        progressBar: false,
      }).show();
    });
}

addToCart.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let pizza = JSON.parse(btn.dataset.pizza);
    pizza.price = pizza.discountedValue || pizza.price;
    updateCart(pizza);
  });
});

// Delete Fuctionality :-
let deleteCartItem = document.querySelectorAll("#deleteCartButton");
if (deleteCartItem) {
  deleteCartItem.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      let pizzaId = button.dataset.pizzaId;
      axios
        .post(`/${pizzaId}/delete`)
        .then((res) => {
          // remove the deleted item from the UI
          button.closest(".cart-item").remove();
          cartCounter.innerText = res.data.totalQty;
          new Noty({
            type: "success",
            timeout: 1000,
            text: "Item Removed From Cart",
            progressBar: false,
          }).show();
        })
        .catch((err) => {
          new Noty({
            type: "success",
            timeout: 1000,
            text: "Iteam Remove Successful👍👍",
            progressBar: false,
          }).show();
        });
      setTimeout(() => {
        location.reload();
      }, 1000);
    });
  });
}

const alertMsg = document.querySelector("#success-alert");
if (alertMsg) {
  setTimeout(() => {
    alertMsg.remove();
  }, 2000);
}

// Chenge Order Status
let statuses = document.querySelectorAll(".status-line");
let hiddenInput = document.querySelector("#hiddenInput");
let order = hiddenInput ? hiddenInput.value : null;
order = JSON.parse(order);
let time = document.createElement("small");

function updateStatus(order) {
  statuses.forEach((status) => {
    status.classList.remove("step-completed");
    status.classList.remove("cureent");
  });
  let stepCompleted = true;
  statuses.forEach((status) => {
    let dataProp = status.dataset.status;
    if (stepCompleted) {
      status.classList.add("step-completed");
    }
    if (dataProp === order.status) {
      stepCompleted = false;
      time.innerText = moment(order.updatedAt).format("hh:mm A");
      status.appendChild(time);
      if (status.nextElementSibling) {
        status.nextElementSibling.classList.add("cureent");
      }
    }
  });
}

updateStatus(order);
initStrip();

// Socket Connection client side
let socket = io();

// Join The Private Room
if (order) {
  socket.emit("join", `order_${order._id}`);
}

let adminAreaPath = window.location.pathname;
if (adminAreaPath.includes("admin")) {
  initAdmin(socket);
  socket.emit("join", "adminRoom");
}

socket.on("orderUpdated", (data) => {
  const updatedOrder = { ...order };
  updatedOrder.updatedAt = moment().format();
  updatedOrder.status = data.status;
  updateStatus(updatedOrder);
  new Noty({
    type: "success",
    timeout: 1000,
    text: "Order Updated 👍👍",
    progressBar: false,
  }).show();
});

// Map facility
initMap();

// *************** Set The shop opent time  **************************
var orderButton = document.getElementById("orderButton");
// Add event listener to the button
if (orderButton) {
  orderButton.addEventListener("click", function () {
    var currentTime = new Date();
    var currentHour = currentTime.getHours();

    // Check if it's night time (between 6pm and 9am)
    if (currentHour >= 19 || currentHour < 9) {
      // Show Noty alert for night time
      new Noty({
        type: "error",
        text: "We currently do not place Your Order. Please try again At 9am To 6pm.",
        timeout: 3000,
        progressBar: false,
      }).show();
      orderButton.type = "button";
    }
  });
}
