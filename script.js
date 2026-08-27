// ===============================
// MOBILE MENU TOGGLE
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// ===============================
// CLOSE MENU AFTER CLICKING LINK
// ===============================

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// ===============================
// STICKY NAVBAR EFFECT
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.background = "rgba(15,23,42,0.98)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "rgba(15,23,42,0.90)";
        header.style.boxShadow = "none";
    }

});

// ===============================
// ACTIVE NAVIGATION LINK
// ===============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

// Create button
const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "↑";
scrollBtn.id = "scrollTopBtn";

document.body.appendChild(scrollBtn);

// Show / Hide Button
window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }

});

// Scroll to Top
scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==========================================
// TYPING EFFECT
// ==========================================

const roles = [
    "Web Developer",
    "Frontend Developer",
    "JavaScript Developer",
    "Computer Engineering Student"
];

const typingText = document.querySelector(".home-content h2");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(0, charIndex++);

        if (charIndex > currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length)
                roleIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 120);

}

typeEffect();


// ==========================================
// REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(
".skill-card, .project-card, .education-box, .about-content, .about-image, form"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// ==========================================
// PROJECT CARD HOVER EFFECT
// ==========================================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});


// ==========================================
// SKILL CARD EFFECT
// ==========================================

const skills = document.querySelectorAll(".skill-card");

skills.forEach(skill => {

    skill.addEventListener("mouseenter", () => {

        skill.style.transform = "translateY(-10px) rotate(2deg)";

    });

    skill.addEventListener("mouseleave", () => {

        skill.style.transform = "translateY(0) rotate(0deg)";

    });

});

// =====================================
// PAGE LOADER
// =====================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        },500);
    }

});

// =====================================
// CONTACT FORM VALIDATION
// =====================================

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
        form.querySelector('input[type="text"]').value.trim();

    const email =
        form.querySelector('input[type="email"]').value.trim();

    const message =
        form.querySelector("textarea").value.trim();

    if(name==="" || email==="" || message===""){

        alert("Please fill in all required fields.");
        return;

    }

    alert("Thank you! Your message has been sent.");

    form.reset();

});

}

// =====================================
// NUMBER COUNTER
// =====================================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter=>{

    counter.innerText="0";

    const updateCounter=()=>{

        const target=+counter.getAttribute("data-target");

        const current=+counter.innerText;

        const increment=target/100;

        if(current<target){

            counter.innerText=Math.ceil(current+increment);

            setTimeout(updateCounter,20);

        }else{

            counter.innerText=target;

        }

    };

    updateCounter();

});

// =====================================
// LIGHT / DARK MODE
// =====================================

const themeBtn=document.createElement("button");

themeBtn.innerHTML="🌙";

themeBtn.id="themeBtn";

document.body.appendChild(themeBtn);

themeBtn.onclick=()=>{

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        themeBtn.innerHTML="☀️";

    }else{

        themeBtn.innerHTML="🌙";

    }

};

// =====================================
// CURRENT YEAR IN FOOTER
// =====================================

const footerText=document.querySelector("footer p");

if(footerText){

footerText.innerHTML=
`© ${new Date().getFullYear()} Rudra Mhatre. All Rights Reserved.`;

}