const form = document.querySelector("form");
const email = document.getElementById('email');
const emailError = document.getElementById("validateError");
const container = document.querySelector(".container");
const successMessage = document.querySelector(".success-message");
const successMessageDesktop = document.querySelector(".success-message-desktop");
const dismissButton = document.getElementById("dismiss-button");
const dismissButtonDesktop = document.getElementById("dismiss-button-desktop");
const mobileImage = document.getElementById('image');
const DesktopImage = document.getElementById('desktop-image');


let isDesktop = window.matchMedia("(min-width: 768px)").matches;
let currentView = null;

function showError() {
    if (email.value.trim() === "") {
        emailError.textContent = "Email is required";
        email.style.backgroundColor = "#ffffff";
        email.style.borderColor = "rgba(148, 148, 148, 0.5)";
    } 
    else if (email.validity.typeMismatch) {
        emailError.textContent = "Valid email required";
        email.style.backgroundColor = "rgba(255, 98, 87, 0.2)";
        email.style.borderColor = "#ff6257";
    } 
}

function resetInputStyles() {
    email.style.backgroundColor = "#ffffff";
    email.style.borderColor = "rgba(148, 148, 148, 0.5)";
    emailError.textContent = "";
}

function setupMobileView() {
    if (currentView === "mobile") return; 
    currentView = "mobile";

    emailError.textContent = "";
    email.style.backgroundColor = "#ffffff";
    email.style.borderColor = "rgba(148, 148, 148, 0.5)";

    successMessageDesktop.classList.remove("active");
    successMessage.classList.remove("active");

    email.removeEventListener("input", handleInput);
    form.removeEventListener("submit", handleMobileSubmit);
    form.removeEventListener("submit", handleDesktopSubmit);
    dismissButton.removeEventListener("click", handleMobileDismiss);
    dismissButtonDesktop.removeEventListener("click", handleDesktopDismiss);

    email.addEventListener("input", handleInput);
    form.addEventListener("submit", handleMobileSubmit);
    dismissButton.addEventListener("click", handleMobileDismiss);
}

function setupDesktopView() {
    if (currentView === "desktop") return; 
    currentView = "desktop";

    emailError.textContent = "";
    email.style.backgroundColor = "#ffffff";
    email.style.borderColor = "rgba(148, 148, 148, 0.5)";

    successMessage.classList.remove("active");
    successMessageDesktop.classList.remove("active");

    email.removeEventListener("input", handleInput);
    form.removeEventListener("submit", handleMobileSubmit);
    form.removeEventListener("submit", handleDesktopSubmit);
    dismissButton.removeEventListener("click", handleMobileDismiss);
    dismissButtonDesktop.removeEventListener("click", handleDesktopDismiss);

    email.addEventListener("input", handleInput);
    form.addEventListener("submit", handleDesktopSubmit);
    dismissButtonDesktop.addEventListener("click", handleDesktopDismiss);
}

function handleInput() {
    if (email.validity.valid) {
        resetInputStyles();
    } else {
        showError();
    }
}

function handleMobileSubmit(event) {
    event.preventDefault();
    if (!email.validity.valid) {
        showError();
    } else {
        let userInput = email.value.trim().toLowerCase();
        let userEmail = document.getElementById("userEmail");
        userEmail.textContent = userInput;
        container.style.display = "none";
        successMessage.classList.add("active");
        email.value = ""; // Clear the email input after successful submission
    }
}

function handleDesktopSubmit(event) {
    event.preventDefault();
    if (!email.validity.valid) {
        showError();
    } else {
        document.getElementById("userEmailDesktop").textContent = email.value.trim().toLowerCase();
        container.style.display = "none";
        successMessageDesktop.classList.add("active");
        email.value = "";
    }
}

function handleMobileDismiss() {    
    successMessage.classList.remove("active");
    container.style.display = "block";
    email.value = "";
    resetInputStyles();
}

function handleDesktopDismiss() {    
    successMessageDesktop.classList.remove("active");
    container.style.display = "flex";
    mobileImage.style.display = "none";
    DesktopImage.style.display = "block";
    email.value = "";
    resetInputStyles();
}

function handleResize() {
    const wasMobileSuccessful = successMessage.classList.contains("active");
    const wasDesktopSuccessful = successMessageDesktop.classList.contains("active");

    isDesktop = window.matchMedia("(min-width: 768px)").matches;

    if (isDesktop) {
        setupDesktopView();
        if (wasMobileSuccessful) {
            successMessage.classList.remove("active");
            successMessageDesktop.classList.add("active");
            document.getElementById("userEmailDesktop").textContent = document.getElementById("userEmail").textContent;
        }
        
    } else {
        setupMobileView();
        if (wasDesktopSuccessful) {
            successMessageDesktop.classList.remove("active");
            successMessage.classList.add("active");
            document.getElementById("userEmail").textContent = document.getElementById("userEmailDesktop").textContent;
        }
    }
}

handleResize();
window.addEventListener("resize", handleResize);


