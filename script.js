
// MODULE 4: VANILLA JAVASCRIPT (3 Features)


// JS Feature 1: Prompt-based personalization
window.onload = function() {
    
    setTimeout(() => {
        let visitorName = prompt("Welcome! What is your name?");
        if (visitorName) {
            document.getElementById('welcome-msg').textContent = 
                "Hi " + visitorName + ", thanks for checking out my portfolio!";
        }
    }, 500);
};

// JS Feature 2: Dynamic Content Update (Footer Year)
const yearSpan = document.getElementById('current-year');
yearSpan.textContent = new Date().getFullYear();

// JS Feature 3: Basic Form Validation
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', function(event) {
    let nameInput = document.getElementById('name').value;
    let emailInput = document.getElementById('email').value;

    if (nameInput.trim() === "" || emailInput.trim() === "") {
        alert("Please fill out both your name and email before submitting.");
        event.preventDefault(); // Stops the form from reloading the page
    } else {
        alert("Thanks for reaching out! Your message was sent.");
        event.preventDefault();
    }
});


// MODULE 4.1: jQuery (2 Features)


$(document).ready(function() {
    
    // jQuery Feature 1: Toggle Class & Update Text (Dark Mode)
    $('#dark-mode-toggle').on('click', function() {
        $('body').toggleClass('dark-theme');
        
      
        if ($('body').hasClass('dark-theme')) {
            $(this).text('☀️ Light Mode');
        } else {
            $(this).text('🌙 Dark Mode');
        }
    });

    // jQuery Feature 2: SlideToggle Events (Show/Hide Project Details)
    $('.project-btn').on('click', function() {
        
        $(this).next('.project-details').slideToggle();
        
        // Change button text dynamically
        let currentText = $(this).text();
        $(this).text(currentText === "View Details" ? "Hide Details" : "View Details");
    });

});