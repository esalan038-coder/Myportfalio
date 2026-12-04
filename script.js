// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Stop page refreshing
    event.preventDefault();

    // Get user information
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Display success message
    document.getElementById("result").textContent =
        "Thank you " + name + "! Your message has been received.";

    // Clear form
    contactForm.reset();

});