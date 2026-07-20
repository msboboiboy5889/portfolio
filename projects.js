// ==============================
// Portfolio Projects JavaScript
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Projects Section Loaded Successfully!");

    // ==========================
    // Fade-in Animation
    // ==========================

    const cards = document.querySelectorAll(".project-card");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    },{threshold:0.2});

    cards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(60px)";
        card.style.transition = "0.8s ease";

        observer.observe(card);

    });


    // ==========================
    // 3D Hover Effect
    // ==========================

    cards.forEach(card => {

        card.addEventListener("mousemove",(e)=>{

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = (x - rect.width/2)/18;
            const rotateX = -(y - rect.height/2)/18;

            card.style.transform =
            `perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.04)`;

        });

        card.addEventListener("mouseleave",()=>{

            card.style.transform="perspective(1000px) rotateX(0) rotateY(0) scale(1)";

        });

    });


    // ==========================
    // Live Demo Button
    // ==========================

    const demoButtons = document.querySelectorAll(".demo-btn");

    demoButtons.forEach(button=>{

        button.addEventListener("click",(e)=>{

            if(button.getAttribute("href")==="#"){

                e.preventDefault();

                alert("🚀 Live Demo Coming Soon!");

            }

        });

    });


    // ==========================
    // Github Button
    // ==========================

    const githubButtons = document.querySelectorAll(".github-btn");

    githubButtons.forEach(button=>{

        button.addEventListener("click",(e)=>{

            const link = button.getAttribute("href");

            if(link === "#"){

                e.preventDefault();

                alert("GitHub Repository Not Available Yet.");

            }

        });

    });


    // ==========================
    // Technology Hover
    // ==========================

    const tech = document.querySelectorAll(".technology span");

    tech.forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            item.style.transform="scale(1.15)";

        });

        item.addEventListener("mouseleave",()=>{

            item.style.transform="scale(1)";

        });

    });


    // ==========================
    // Image Click Zoom
    // ==========================

    const images = document.querySelectorAll(".project-card img");

    images.forEach(image=>{

        image.style.cursor="pointer";

        image.addEventListener("click",()=>{

            const popup = window.open("");

            popup.document.write(`
            <html>
            <head>
            <title>Project Image</title>

            <style>

            body{

                margin:0;
                display:flex;
                justify-content:center;
                align-items:center;
                height:100vh;
                background:black;

            }

            img{

                max-width:90%;
                max-height:90%;
                border-radius:15px;
                box-shadow:0 0 30px #b74b4b;

            }

            </style>

            </head>

            <body>

            <img src="${image.src}">

            </body>

            </html>
            `);

        });

    });


    // ==========================
    // Smooth Scroll
    // ==========================

    document.querySelector(".section-title").addEventListener("click",()=>{

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

});