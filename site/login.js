const wrapper = document.querySelector('.wrapper');
const registerLink = document.querySelector('.register-link');
const loginLink = document.querySelector('.login-link');
const formButtons = document.querySelectorAll('.btn'); // Select all buttons in forms
const popup = document.createElement('div'); // Create the popup dynamically

// Add the popup HTML structure
popup.classList.add('popup');
popup.innerHTML = `
    <div class="popup-content">
        <div class="popup-icon">✔️</div>
        <p>Done</p>
    </div>
`;
document.body.appendChild(popup); // Append popup to body

// Event listeners for switching forms
registerLink.onclick = () => {
    wrapper.classList.add('active');
};

loginLink.onclick = () => {
    wrapper.classList.remove('active');
};

// Function to show popup and redirect
function showPopupAndRedirect() {
    popup.classList.add('active'); // Show popup
    setTimeout(() => {
        popup.classList.remove('active'); // Hide popup
        window.location.href = 'index.html'; // Redirect to index.html
    }, 2000); // 2000ms = 2 seconds
}

// Add event listener to form buttons for submission
formButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent form default submission
        showPopupAndRedirect(); // Show the popup and redirect
    });
});
