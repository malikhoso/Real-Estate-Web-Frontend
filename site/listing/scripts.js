// Toggle mobile menu
const menuBtn = document.getElementById('menu-btn');
const menu = document.querySelector('.header .navbar .menu');

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// Close the mobile menu when a menu item is clicked
const menuItems = document.querySelectorAll('.header .navbar .menu ul li a');

menuItems.forEach(item => {
    item.addEventListener('click', () => {
        menu.classList.remove('active');
    });
});

// Simulate saving the property
const savePropertyForm = document.querySelector('.view-property form');

if (savePropertyForm) {
    savePropertyForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from submitting
        alert('Property saved successfully!'); // Simulate saving action
    });
}