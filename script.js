document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Get error elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMsg = document.getElementById("successMsg");

    // Clear previous messages
    nameError.innerText = "";
    emailError.innerText = "";
    messageError.innerText = "";
    successMsg.innerText = "";

    // Name validation
    if (name === "") {
        nameError.innerText = "⚠ Please enter your name.";
        isValid = false;
    }

    // Email validation with regex
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (email === "") {
        emailError.innerText = "Email is required.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.innerText = "Invalid email format.";
        isValid = false;
    }

    // Message validation
    if (message === "") {
        messageError.innerText = " Message cannot be empty.";
        isValid = false;
    }

    // Success
    if (isValid) {
        successMsg.innerText = "Your message has been sent successfully!";
        document.getElementById("contactForm").reset();
    }
});
