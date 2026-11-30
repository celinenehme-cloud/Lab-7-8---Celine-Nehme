// PART E: CONTACT FORM VALIDATION (contact.html)
const contactForm = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");

const firstName = document.querySelector("#firstName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector("#consent");

// - On submit: preventDefault, check every required field.
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let hasErrors = false;
    let firstInvalidField = null;
        if (firstName.value.trim() === "") {
        document.querySelector("#firstNameFeedback").textContent =
            "Please enter your first name.";

        firstName.classList.add("is-invalid");
        hasErrors = true;
        firstInvalidField = firstInvalidField || firstName;
    }
        if (email.value.trim() === "" || !email.validity.valid) {
        document.querySelector("#emailFeedback").textContent =
            "Please enter a valid email address.";

        email.classList.add("is-invalid");
        hasErrors = true;
        firstInvalidField = firstInvalidField || email;
    }
// - Show a specific message in the feedback div and add is-invalid.
    if (message.value.trim().length < 10) {
        document.querySelector("#messageFeedback").textContent =
            "Please enter a message with at least 10 characters.";

        message.classList.add("is-invalid");
        hasErrors = true;
        firstInvalidField = firstInvalidField || message;
    }

        if (!consent.checked) {
        document.querySelector("#consentFeedback").textContent =
            "Please agree to be contacted.";

        consent.classList.add("is-invalid");
        hasErrors = true;
        firstInvalidField = firstInvalidField || consent;
    }

// - Move focus to the first invalid field.
    if (hasErrors) {
        firstInvalidField.focus();
        return;
    }



// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert(). 
    const name = firstName.value.trim();

    confirmBox.textContent =
        "Thanks, " + name + "! Your message has been received.";

    confirmBox.classList.remove("d-none");

    contactForm.reset();

});

// - Clear errors as the visitor corrects a field (input event).
[firstName, email, message, consent].forEach(function(field) {

    field.addEventListener("input", function() {

        field.classList.remove("is-invalid");

        const feedback = document.querySelector(
            "#" + field.id + "Feedback"
        );

        feedback.textContent = "";

    });

});