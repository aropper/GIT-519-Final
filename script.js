const toggleBtn = document.getElementById("modeToggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️";
    } else {
        toggleBtn.textContent = "🌙";
    }
});

const services = {
    branding: {
        title: "Brand Identity Design",
        description: `
            <p>We craft strategic brand systems that communicate clarity and confidence.</p>
            <p>From logo development to full identity guidelines, we build cohesive visual ecosystems.</p>
        `
    },
    web: {
        title: "Website Design & Development",
        description: `
            <p>Modern, responsive websites designed for performance and user engagement.</p>
            <p>We combine UI precision with clean development practices.</p>
        `
    },
    ux: {
        title: "UX Research & Audit",
        description: `
            <p>We analyze user behavior to uncover friction points and improve conversion flow.</p>
            <p>Data-driven decisions guide every design improvement.</p>
        `
    },
    social: {
        title: "Social Media Strategy",
        description: `
            <p>Strategic content planning that builds engagement and brand authority.</p>
            <p>We align messaging with measurable growth objectives.</p>
        `
    }
};

const serviceButtons = document.querySelectorAll(".service-btn");
const serviceDisplay = document.getElementById("serviceDisplay");
function loadService(serviceKey) {
    const service = services[serviceKey];

    serviceDisplay.innerHTML = `
        <h3>${service.title}</h3>
        ${service.description}
    `;
}
serviceButtons.forEach(button => {
    button.addEventListener("click", () => {

        const serviceKey = button.dataset.service;


        loadService(serviceKey);


        serviceButtons.forEach(btn => btn.classList.remove("active"));


        button.classList.add("active");
    });
});

loadService("branding");
const calculateBtn = document.getElementById("calculateBtn");


function calculateTotal() {

    const websiteValue = parseInt(document.getElementById("websiteType").value);
    const brandingValue = parseInt(document.getElementById("branding").value);
    const addons = document.querySelectorAll(".addon:checked");

    let addonTotal = 0;

    addons.forEach(function (addon) {
        addonTotal += parseInt(addon.value);
    });

    let total = websiteValue + brandingValue + addonTotal;

    if (discountWon) {
        total = total * 0.9;
    }

    const totalDisplay = document.getElementById("totalCost");

    if (total === 0) {
        totalDisplay.textContent = "Please select at least one option.";
    } else {
        totalDisplay.textContent = "Estimated Total: $" + total.toLocaleString();
    }
}

document.getElementById("websiteType").addEventListener("change", calculateTotal);
document.getElementById("branding").addEventListener("change", calculateTotal);

document.querySelectorAll(".addon").forEach(addon => {
    addon.addEventListener("change", calculateTotal);
});


const guessBtn = document.getElementById("guessBtn");
const userGuessInput = document.getElementById("userGuess");
const gameResult = document.getElementById("gameResult");

let winningNumber = Math.floor(Math.random() * 10) + 1;
let discountWon = false;

guessBtn.addEventListener("click", function () {

    const userGuess = parseInt(userGuessInput.value);

    if (!userGuess || userGuess < 1 || userGuess > 10) {
        gameResult.textContent = "Please enter a valid number between 1 and 10.";
        return;
    }

    if (userGuess === winningNumber) {
        gameResult.textContent = "🎉 Congratulations! You won 10% off your project!";
        discountWon = true;
    } else {
        gameResult.textContent = "Not quite! Try refreshing the page to play again.";
    }
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let valid = true;

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const comments = document.getElementById("comments");
    const contactMethod = document.querySelector('input[name="contactMethod"]:checked');

    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    if (fullName.value.trim() === "") {
        document.getElementById("nameError").textContent = "Full name is required.";
        valid = false;
    }

    if (email.value.trim() === "") {
        document.getElementById("emailError").textContent = "Email is required.";
        valid = false;
    } else if (!email.value.includes("@")) {
        document.getElementById("emailError").textContent = "Enter a valid email address.";
        valid = false;
    }

    if (comments.value.trim() === "") {
        document.getElementById("commentsError").textContent = "Project details are required.";
        valid = false;
    }

    if (!contactMethod) {
        document.getElementById("contactMethodError").textContent = "Please select a contact method.";
        valid = false;
    }

    if (valid) {
        document.getElementById("formSuccess").textContent =
            "Thank you! Your inquiry has been submitted successfully.";

        contactForm.reset();
    }

});

