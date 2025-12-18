import { loadStripe } from "@stripe/stripe-js";
import { placOrder } from "./apiService";

export async function initStrip() {
  // Stripe Working
  const stripe = await loadStripe(
    "pk_test_51Meg0YSFwuTVITcPaZvUphEjTjU7ANlCQUbI6EDNlgs3156j8E6tndUZZaFdiYFXhKddQMT1LS6viszZPaxJ30eK00JviAA7BK"
  );
  let card = null;

  function mountWidgit() {
    const elements = stripe.elements();

    let style = {
      base: {
        color: "#32325d",
        fontFamily: '"Helvetica Neue", Helvetica, sans-serif',
        fontSmoothing: "antialiased",
        fontSize: "16px",
        "::placeholder": {
          color: "#aab7c4",
        },
      },
      invalid: {
        color: "#fa755a",
        iconColor: "#fa755a",
      },
    };

    card = elements.create("card", { style, hidePostalCode: true });
    card.mount("#card-element");
  }

  const paymentType = document.querySelector("#paymentType");
  if (!paymentType) {
    return;
  }
  paymentType.addEventListener("change", (e) => {
    if (e.target.value === "card") {
      mountWidgit();
    } else {
      card.destroy();
    }
  });

  // Ajax call for payment
  const paymentForm = document.querySelector("#payment-form");
  if (paymentForm) {
    paymentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let formData = new FormData(paymentForm);
      let formObject = {};
      for (let [key, value] of formData.entries()) {
        formObject[key] = value;
      }
      if (!card) {
        placOrder(formObject);
        console.log(formObject);
        return;
      }
      // Verify The Card
      stripe
        .createToken(card)
        .then((result) => {
          formObject.stripeToken = result.token.id;
          placOrder(formObject);
        })
        .catch((err) => {
          console.log(err);
        });
    });
  }
}
