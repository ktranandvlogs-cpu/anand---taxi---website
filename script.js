const bookingForm = document.getElementById('bookingForm');
const resultBox = document.getElementById('result');

const pricePerKm = {
  Hatchback: 12,
  Sedan: 14,
  SUV: 18,
  Innova: 22
};

bookingForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const pickup = document.getElementById('pickup').value.trim();
  const drop = document.getElementById('drop').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const tripType = document.getElementById('tripType').value;
  const carType = document.getElementById('carType').value;
  const distance = Number(document.getElementById('distance').value);
  const message = document.getElementById('message').value.trim();

  if (!pricePerKm[carType] || distance <= 0) {
    alert('Please select car and enter valid distance.');
    return;
  }

  let baseFare = distance * pricePerKm[carType];

  if (tripType === 'Round Trip') {
    baseFare = baseFare * 2;
  }

  const driverCharge = 300;
  const totalFare = baseFare + driverCharge;

  const whatsappNumber = '919310159721';
  const whatsappMessage = `Taxi Booking Request%0A%0AName: ${name}%0AMobile: ${phone}%0APickup: ${pickup}%0ADrop: ${drop}%0ADate: ${date}%0ATime: ${time}%0ATrip Type: ${tripType}%0ACar Type: ${carType}%0ADistance: ${distance} KM%0AEstimated Fare: ₹${totalFare}%0AMessage: ${message}`;

  resultBox.style.display = 'block';
  resultBox.innerHTML = `
    <strong>Booking Summary</strong><br>
    Name: ${name}<br>
    Trip: ${pickup} to ${drop}<br>
    Car: ${carType}<br>
    Distance: ${distance} KM<br>
    Estimated Fare: <strong>₹${totalFare}</strong><br><br>
    <a class="btn" target="_blank" href="https://wa.me/${whatsappNumber}?text=${whatsappMessage}">Send Booking on WhatsApp</a>
  `;
});
