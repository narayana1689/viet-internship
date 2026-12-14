// 1. CLICK EVENT

const clickButton = document.getElementById("clickButton");
const message = document.getElementById("message");

clickButton.addEventListener("click", function() {
    message.textContent = "Hello! You clicked the button successfully!";
});


// 2. SHOW AND HIDE SKILLS

const toggleButton = document.getElementById("toggleSkills");
const skillsList = document.getElementById("skillsList");

toggleButton.addEventListener("click", function() {
    skillsList.classList.toggle("hidden");
});


// 3. FORM HANDLING AND LOCAL STORAGE

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const userMessage = document.getElementById("userMessage").value.trim();

    const contact = {
        name: name,
        email: email,
        message: userMessage
    };

    const savedContacts = JSON.parse(
        localStorage.getItem("contacts") || "[]"
    );

    savedContacts.push(contact);

    localStorage.setItem("contacts", JSON.stringify(savedContacts));

    formMessage.textContent = "Your message was saved successfully!";

    contactForm.reset();
});


// 4. DISPLAY SAVED MESSAGES

const showMessagesButton = document.getElementById("showMessages");
const savedMessages = document.getElementById("savedMessages");

showMessagesButton.addEventListener("click", function() {
    savedMessages.innerHTML = "";

    const contacts = JSON.parse(
        localStorage.getItem("contacts") || "[]"
    );

    if (contacts.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No saved messages yet.";
        savedMessages.appendChild(item);
        return;
    }

    contacts.forEach(function(contact) {
        const item = document.createElement("li");

        item.textContent =
            contact.name + " (" + contact.email + "): " +
            contact.message;

        savedMessages.appendChild(item);
    });
});