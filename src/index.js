import initialize_homepage from "./homepage.js";
import initialize_menu from "./menu.js";
import initialize_about from "./about.js";

import "./styles/variables.css";
import "./styles/style.css";
import "./styles/reset.css";
import "./styles/homepage.css";
import "./styles/menu.css";
import "./styles/about.css";

// Tab-switching logic 
const homepageTab = document.querySelector('a[href="#home"]');
const menuTab = document.querySelector('a[href="#menu"]');
const aboutTab = document.querySelector('a[href="#about"]');

homepageTab.addEventListener('click', () => {
    clearContent();
    initialize_homepage();
});

menuTab.addEventListener('click', () => {
    clearContent();
    initialize_menu();
});

aboutTab.addEventListener('click', () => {
    clearContent();
    initialize_about();
}); 

// Clears contents of the content div
function clearContent() {
    var contentDiv = document.getElementById('content');
    contentDiv.replaceChildren();
}

initialize_homepage(); // Load homepage by default