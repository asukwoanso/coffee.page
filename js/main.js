// main.js

// Menu Toggle for Mobile Responsiveness
let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let searchBox = document.querySelector('.search-box'); // Ensure this element exists in index.html

// Toggle the 'active' class on both the icon (to change it to 'X') 
// and the navbar (to make it visible)
menu.onclick = () => {
    menu.classList.toggle('bx-x'); 
    navbar.classList.toggle('active');
    // Also close the search box if the menu is opened/closed
    document.querySelector('.search-box').classList.remove('active');
};

// Search Toggle
let search = document.querySelector('#search-icon');
search.onclick = () => {
    document.querySelector('.search-box').classList.toggle('active');
    // Also close the menu bar if the search box is opened
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
};