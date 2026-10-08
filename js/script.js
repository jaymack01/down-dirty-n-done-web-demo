/* =========================
   PAGE LOADER
========================= */

function hidePageLoader() {
    const loader = document.getElementById("page-loader");

    if (!loader) {
        return;
    }

    loader.classList.add("loader-hidden");

    setTimeout(function () {
        loader.style.display = "none";
    }, 400);
}


/* Hide loader once the page HTML is ready */
document.addEventListener("DOMContentLoaded", function () {

    setTimeout(function () {
        hidePageLoader();
    }, 500);

});


/* Backup so loader can never stay stuck */
setTimeout(function () {
    hidePageLoader();
}, 2500);

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-up, .reveal-scale"
);

if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");

                    // Stops observing after the animation happens once
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
}


/* =========================
   QUOTE FORM
========================= */

const quoteForm = document.getElementById("quote-form");
const formStatus = document.getElementById("form-status");

if (quoteForm && formStatus) {

    quoteForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const submitButton = quoteForm.querySelector('button[type="submit"]');

        // Save original button text
        const originalButtonText = submitButton
            ? submitButton.textContent
            : "Request My Free Quote";

        // Show sending state
        formStatus.textContent = "Sending...";
        formStatus.className = "form-sending";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        const formData = new FormData(quoteForm);

        try {

            const response = await fetch(quoteForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json"
                }
            });

            if (response.ok) {

                formStatus.textContent =
                    "✓ Request sent! We'll get back to you soon.";

                formStatus.className = "form-success";

                // Clear form after successful submission
                quoteForm.reset();

            } else {

                const responseData = await response.json().catch(() => null);

                console.error(
                    "Form submission error:",
                    responseData
                );

                formStatus.textContent =
                    "Something went wrong. Please try again.";

                formStatus.className = "form-error";
            }

        } catch (error) {

            console.error("Form submission failed:", error);

            formStatus.textContent =
                "Something went wrong. Please check your connection and try again.";

            formStatus.className = "form-error";

        } finally {

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }

        }
    });
}


/* =========================
   SMOOTH SCROLL
========================= */

const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        // Prevent empty "#" links from jumping to top
        if (targetId === "#") {
            event.preventDefault();
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });

});