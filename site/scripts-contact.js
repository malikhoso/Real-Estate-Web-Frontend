// Access the form and popup elements
const form = document.getElementById('contact-form');
const popup = document.getElementById('popup');

// Function to show the popup
function showPopup(event) {
    event.preventDefault(); // Prevent form submission
    popup.style.display = 'flex'; // Show the popup
}

// Function to redirect to the index page after clicking "OK"
function redirectToHomePage() {
    window.location.href = 'index.html'; // Redirect to index.html
}

// Add event listener to the form submission
form.addEventListener('submit', showPopup);
