
// 1. Select the welcome button
const welcomeButton = document.getElementById("welcome-button");

// 2. Select the welcome message
const welcomeMessage = document.getElementById("welcome-message");

// 3. Listen for a button click
welcomeButton.addEventListener("click", function() {
    welcomeMessage.textContent = "Hello! Thanks for visiting my portfolio. Welcome!";
});

// 4. Select the mobile menu button
const menuToggle = document.getElementById("menu-toggle");

// 5. Select the navigation menu
const navigation = document.getElementById("navigation");

// 6. Open and close the navigation menu
menuToggle.addEventListener("click", function() {
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// 7. Close the menu after clicking a navigation link
const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// 8. Automatically display the current year
document.getElementById("year").textContent = new Date().getFullYear();
