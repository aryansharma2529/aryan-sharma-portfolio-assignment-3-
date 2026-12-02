
// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Show success message
    alert("Thank you for contacting me! - Aryan Sharma");

    // Clear form fields
    contactForm.reset();

});


// SMOOTH SCROLLING
document.querySelectorAll('nav a, .btn, footer a').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// SCROLL ANIMATION
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(
    ".about, .skill-card, .project-card, #contact"
).forEach(element => {

    observer.observe(element);

});
