// Welcome message
window.onload = function () {
    console.log("Welcome to My Portfolio Website!");
};

// Contact form validation
document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            alert("Thank you! Your message has been submitted.");

            form.reset();
        });
    }
});