import leaflet from "leaflet";
import Noty from "noty";

function initMap() {
  const maps = document.querySelector("#map");
  if (maps) {
    const map = L.map("map").setView(
      [22.704583863612417, 78.82384623965584],
      5
    );
    const tileUrl = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
    const attribution =
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Coded by Rohit Raghunath Bhoye';

    const tiles = L.tileLayer(tileUrl, { attribution });
    tiles.addTo(map);

    // Circule On The Jawhar
    // const CLayer = L.circle([19.913607746656837, 73.22705244376961], {
    //   radius: 1500,
    // }).addTo(map);

    // Circle On The Map Nashik
    const CLayer2 = L.circle([19.993970963434098, 73.8020982429378], {
      radius: 6000,
    }).addTo(map);

    // Circle On the Map Udaypur
    // const CLayer3 = L.circle([24.589540148998196, 73.71276539629785], {
    //   radius: 7000,
    // }).addTo(map);

    // Shop Icone
    const icon = L.icon({
      iconUrl: "/image/pizzaMap.png",
      iconSize: [80, 60],
    });

    // const marker1 = L.marker([19.91837404739214, 73.22738138736493], {
    //   icon,
    // })
    //   .bindPopup(
    //     `<div>
    // <h4>Jawhar Shop</h4>
    // <p>Bypass Road, across Rajiv Gandhi Stadium, near Old ITI, Yeshwant Nagar, Jawhar, Maharashtra 401603</p>
    // <div class="phone-number">
    //   <a href="tel:8380081785"><i class="fa-solid fa-phone"></i> 8383838383</a>
    // </div>
    // </div>`,
    //     { closeButton: false, offset: L.point(0, -8) }
    //   )
    //   .openPopup()
    //   .addTo(map);

    // Add The Marker in the Map
    const marker2 = L.marker([19.992196287297695, 73.7926402458291], {
      icon,
    })
      .bindPopup(
        `<div>
    <h4>Nashik Shop</h4>
    <p>Falah Society, Dwarka, Nashik, Maharashtra 422011</p>
    <div class="phone-number">
      <a href="tel:8380081785"><i class="fa-solid fa-phone"></i>8380081785</a>
    </div>
    </div>`,
        { closeButton: false, offset: L.point(0, -8) }
      )
      .openPopup()
      .addTo(map);

    // const marker3 = L.marker([24.5863035851257, 73.7024771466693], {
    //   icon,
    // })
    //   .bindPopup(
    //     `<div>
    //   <h4>UdayPur Shop</h4>
    //   <p>HPP2+FWF, Shastri Marg, Ashok Nagar, Udaipur, Rajasthan 313001</p>
    //   <div class="phone-number">
    //     <a href="tel:102"><i class="fa-solid fa-phone"></i> 23 2323 2323</a>
    //   </div>
    //   </div>`,
    //     { closeButton: false, offset: L.point(0, -8) }
    //   )
    //   .openPopup()
    //   .addTo(map);

    // check availability
    const checkDeliveryButton = document.getElementById("checkDeliveryButton");
    checkDeliveryButton.addEventListener("click", function () {
      if (!navigator.geolocation) {
        new Noty({
          type: "error",
          timeout: 1000,
          text: "Sorry, your browser doesn't support geolocation",
          progressBar: false,
        }).show();
        return;
      }
      navigator.geolocation.getCurrentPosition(
        function (position) {
          // const center1 = [19.913607746656837, 73.22705244376961];  //Jawhar
          const center2 = [19.993970963434098, 73.8020982429378]; //Nashik
          // const center3 = [24.589540148998196, 73.71276539629785]; //Udaypur
          // const radius1 = 1500;
          const radius2 = 6000;
          // const radius3 = 7000;

          const userLocation = L.latLng(
            position.coords.latitude,
            position.coords.longitude
          );
          // const distanceToCenter1 = userLocation.distanceTo(center1);
          const distanceToCenter2 = userLocation.distanceTo(center2);
          // const distanceToCenter3 = userLocation.distanceTo(center3);

          if (
            // distanceToCenter1 > radius1 &&
            // distanceToCenter3 > radius3 &&
            distanceToCenter2 > radius2
          ) {
            new Noty({
              type: "error",
              timeout: 1000,
              text: "Sorry, but we do not deliver pizza to your location 🙏🙏",
              progressBar: false,
            }).show();
          } else {
            new Noty({
              type: "success",
              timeout: 1000,
              text: "Yes, we can deliver pizza to your city 🍕🍕",
              progressBar: false,
            }).show();
          }
        },
        function () {
          new Noty({
            type: "error",
            timeout: 1000,
            text: "Sorry, please turn on your GPS to check for pizza delivery availability ",
            progressBar: false,
          }).show();
        }
      );
    });
  }
}

export { initMap };
