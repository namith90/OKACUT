
// ==================================
// OKACUT WEBSITE JAVASCRIPT
// ==================================

// Replace with your WhatsApp business number.
// Example: 919876543210

const whatsapp = "918332869946";


// PORTFOLIO FILTER

const buttons = document.querySelectorAll(".filters button");
const images = document.querySelectorAll(".gallery img");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        images.forEach(img => {

            if (filter === "all" || img.dataset.type === filter) {
                img.classList.remove("hide");
            } else {
                img.classList.add("hide");
            }

        });

    });

});


// BOOKING FORM

document.getElementById("bookingForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const location = document.getElementById("location").value.trim();
    const message = document.getElementById("message").value.trim();

    const text = `
Hello OKACUT!

I want to book a shoot.

Name: ${name}
Phone: ${phone}
Service: ${service}
Date: ${date}
Time: ${time}
Location: ${location}

Project Details: ${message}

Thank you!
    `;

    window.open(
        "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text),
        "_blank"
    );

});


// CREW APPLICATION FORM

document.getElementById("crewForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("crewName").value.trim();
    const city = document.getElementById("city").value.trim();
    const phone = document.getElementById("crewPhone").value.trim();
    const role = document.getElementById("role").value;
    const gear = document.getElementById("gear").value.trim();
    const portfolio = document.getElementById("portfolio").value.trim();

    const text = `
Hello OKACUT!

I want to join your creative team.

Name: ${name}
City: ${city}
Phone: ${phone}
Role: ${role}
Gear / Software: ${gear}
Portfolio: ${portfolio}

Thank you!
    `;

    window.open(
        "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text),
        "_blank"
    );

});


// DISABLE PAST BOOKING DATES

const date = document.getElementById("date");

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

date.min = `${year}-${month}-${day}`;
