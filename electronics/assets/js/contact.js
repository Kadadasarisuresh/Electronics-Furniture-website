const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxhHf4lSQWxoREnDb2vf3Qv7EN5Yb4wHuvL8K1gI-GZVe_hPrJdiOoSd6ocsi8bjTtD/exec";

const form = document.getElementById("contactForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const submitBtn = form.querySelector("button");

    submitBtn.disabled = true;

    submitBtn.innerHTML = "Sending...";

    const data = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        subject: document.getElementById("subject").value,

        message: document.getElementById("message").value

    };

    try {

        const response = await fetch(SCRIPT_URL, {

            method: "POST",

            body: JSON.stringify(data)

        });

        const result = await response.json();

        if (result.status === "success") {

            alert("Thank you " + data.name + "! Your form has been submitted successfully.");

            form.reset();

        } else {

            alert("Submission failed.");

        }

    } catch (error) {

        alert("Unable to connect to the server.");

    }

    submitBtn.disabled = false;

    submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';

});