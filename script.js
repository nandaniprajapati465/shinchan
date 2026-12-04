// Set minimum travel date to today

const travelDate = document.getElementById("travelDate");

const today = new Date();
const dateString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

travelDate.min = dateString;


// Destination booking buttons

const bookingButtons = document.querySelectorAll(".book-destination");

bookingButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const place = button.getAttribute("data-place");

        document.getElementById("destination").value = place;

        document.getElementById("message").value =
            "I am interested in booking a trip to " + place + ".";

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// Contact form and confirmation popup

const contactForm = document.getElementById("contactForm");

const confirmPopup = document.getElementById("confirmPopup");
const successPopup = document.getElementById("successPopup");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    confirmPopup.style.display = "flex";

});


// Yes Submit button
document.getElementById("yesBtn").addEventListener("click", function() {

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("travelDate").value;
    const persons = Number(document.getElementById("persons").value);
    const message = document.getElementById("message").value;

    const prices = {
        "Japan": 45999,
        "Bali": 29999,
        "Maldives": 39999,
        "South Korea": 49999,
        "Dubai": 34999,
        "Goa": 8999,
        "Canada": 89999
    };

    const pricePerPerson = prices[destination];
    const total = pricePerPerson * persons;

    document.getElementById("bookingDetails").innerHTML = `
        <p><b>Name:</b> ${firstName} ${lastName}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Destination:</b> ${destination}</p>
        <p><b>Travel Date:</b> ${date}</p>
        <p><b>Persons:</b> ${persons}</p>
        <p><b>Price Per Person:</b> ₹${pricePerPerson.toLocaleString("en-IN")}</p>
        <p><b>Message:</b> ${message || "No message"}</p>
    `;

    document.getElementById("totalAmount").innerHTML =
        "Total Amount: ₹" + total.toLocaleString("en-IN");

    confirmPopup.style.display = "none";
    successPopup.style.display = "flex";

    contactForm.reset();

});

// Cancel button

document.getElementById("cancelBtn").addEventListener("click", function() {

    confirmPopup.style.display = "none";

});


// Success popup close button

document.getElementById("closeBtn").addEventListener("click", function() {

    successPopup.style.display = "none";

});


// Close popup by clicking outside

window.addEventListener("click", function(event) {

    if (event.target === confirmPopup) {
        confirmPopup.style.display = "none";
    }

    if (event.target === successPopup) {
        successPopup.style.display = "none";
    }

});