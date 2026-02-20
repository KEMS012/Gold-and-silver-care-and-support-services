function sendMail(event) {
    event.preventDefault();

    const serviceID = "service_znjgcfp";
    const templateID = "template_916hzfp";

    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            alert("Application Sent Successfully!");
            this.reset();
            setTimeout(() => {
                // Redirect to landing page (index.html) after successful submission
                window.location.href = "index.html";
            }, 1000);
        })
        .catch((err) => {
            alert("Error sending mail.");
            console.log(err);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("applicationForm");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.querySelector(".nav-links");

    if (form) {
        form.addEventListener("submit", sendMail);
    }

    if (menuToggle && navLinks) {
        menuToggle.onclick = () => {
            navLinks.classList.toggle("show");
        };

        navLinks.onclick = () => {
            navLinks.classList.remove("show");
        };
    }
});