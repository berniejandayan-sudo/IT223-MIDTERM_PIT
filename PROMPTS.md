# AI Prompt Log & Study Guide

This document logs the AI prompts used to brainstorm concepts, generate ideas, and troubleshoot layouts for my single-page HTML resume project.


---


 Prompt 1: Resume Structure
> Prompt: "I need to build a single-page HTML resume for a class project. What are 5 essential sections I should include for an IT student focusing on web development?"

Output:
For an IT student, your resume needs to prove you can actually build things, not just pass tests. Here are the 5 essential sections, prioritized for web development:

1. Header & Links: Beyond your name and email, this must include clickable links to your GitHub profile and LinkedIn. If you have a live portfolio URL, it goes here.
2. Technical Skills Matrix: Don't just list a wall of text. Group your skills logically so recruiters can scan them:
   Frontend: HTML5, CSS3, JavaScript, Bootstrap/Tailwind.
   Backend & DB: PHP, MySQL, Laravel (since you're working with a LAMP stack).
   Tools: Git/GitHub, Figma, Linux.
3.Featured Projects (The Core): This is the most critical section. Highlight 2-3 projects (like your Enrollment System). For each, list the Name, Tech Stack used, a 1-sentence description of the problem it solves, and a link to the code repo.
4. Education: Keep it brief. Degree, University, Expected Graduation Date, and 2-3 highly relevant courses (e.g., Database Architecture, Web Development).
5. About Me / Professional Profile:** A strict 2-3 sentence "elevator pitch." Focus on what you enjoy building and what technologies you are currently mastering.


---


Prompt 2: CSS Flexbox Alignment
> Prompt "I am building a web portfolio and need to use CSS Flexbox. Can you explain the difference between `justify-content` and `align-items` with simple examples?"

Output:
The easiest way to understand Flexbox is to think about the Main Axis and the Cross Axis. By default, Flexbox arranges items in a horizontal row (left to right). That row is your Main Axis. The vertical direction (top to bottom) is your Cross Axis.

`justify-content` aligns items along the MAIN axis (horizontal).**
  It controls left/right spacing. 
  *Example:* `justify-content: center;` pushes all your buttons to the exact middle of the horizontal row. `justify-content: space-between;` shoves the first button to the far left and the last button to the far right.
`align-items` aligns items along the CROSS axis (vertical).**
  It controls up/down spacing. 
  *Example:* If your flex container is 200px tall, `align-items: center;` moves your buttons so they float perfectly in the middle of that vertical space, rather than sitting at the top or bottom edge.

If you want a button perfectly dead-center in the middle of a screen, you need both:

```css
.container {
  display: flex;
  justify-content: center; /* Centers horizontally */
  align-items: center;     /* Centers vertically */
}


---


Prompt 3: Vanilla JavaScript Features
Prompt: "My assignment requires 3 simple Vanilla JavaScript features. What are some easy, interactive ideas I can add to a static HTML resume that don't require a backend?"

Output:
Here are three impressive but simple Vanilla JS features that live entirely in the browser:

Dynamic Greeting based on Time of Day: Read the user's local system clock and update a header dynamically.

Logic: Get new Date().getHours(). If it's < 12, inject "Good Morning!" into the DOM. If < 18, "Good Afternoon!", else "Good Evening!".

"Back to Top" Scroll Button: A button that is hidden by default but appears when the user scrolls down the page.

Logic: Listen for the window.onscroll event. If document.documentElement.scrollTop > 300, change the button's CSS to display: block. When clicked, use window.scrollTo({top: 0, behavior: 'smooth'}).

Front-End Form Validation: Prevent a contact form from submitting if fields are empty.

Logic: Attach an addEventListener('submit', ...) to the form. Check if the email.value includes an "@" symbol and if the name.value is not empty. If validation fails, use event.preventDefault() to stop the page reload and show a red error text.


---


Prompt 4: jQuery Animations
Prompt: "I need to use jQuery to show and hide a hidden <div> when a button is clicked. What is the difference between .toggle() and .slideToggle() in jQuery?"

Output:
Both methods alternate between hiding an element (display: none) and showing it (display: block), but the visual user experience is completely different.

.toggle() is an instant snap. When you click the button, the <div> instantly appears or disappears. It is abrupt. It is functionally identical to instantly switching a light switch on and off.

.slideToggle() is a smooth animation. When you click the button, jQuery smoothly calculates the height of the hidden <div> and animates it sliding down like a garage door opening. When clicked again, it smoothly slides back up until its height is 0, and then hides it. It creates a much more modern, professional "accordion" effect.


---


Prompt 5: Responsive Image Scaling
Prompt: "I have a layout bug. My image is stretching when I resize the browser window. What CSS properties should I look at to fix responsive image scaling?"

Output:
Images stretch when you try to force them into a box that doesn't match their original aspect ratio. To fix this, you need to stop hardcoding fixed pixel values (like width: 300px; height: 300px;) and use fluid scaling.

Fix 1: The Golden Rule for Responsive Images
Apply this to your images so they scale up and down with the browser window without ever distorting:

CSS
img.responsive {
  max-width: 100%; /* Never wider than its container */
  height: auto;    /* Automatically calculates height to maintain aspect ratio */
}
Fix 2: Fixing Fixed-Size Boxes (like Profile Pictures)
If your design requires a perfect square or circle (like an avatar), but the uploaded photo is a rectangle, height: auto will ruin your layout. Instead, use object-fit.

CSS
img.avatar {
  width: 150px;
  height: 150px;
  object-fit: cover; /* Acts like a mask: fills the box completely and crops off the excess edges rather than squishing the image. */
  border-radius: 50%; /* Makes it a circle */
}