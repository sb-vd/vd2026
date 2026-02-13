document.addEventListener("DOMContentLoaded", () => {
    const envelope = document.getElementById("envelope");
    const step1 = document.getElementById("step-1");
    const step2 = document.getElementById("step-2");
    const step3 = document.getElementById("step-3");
    const step4 = document.getElementById("step-4");
    
    const yesBtn = document.getElementById("yes-btn");
    const noBtn = document.getElementById("no-btn");
    
    const slideImg = document.getElementById("slide-img");
    const slideDesc = document.getElementById("slide-desc");
    const nextSlideBtn = document.getElementById("next-slide-btn");

    // --- 📝 SLIDESHOW DATA (EDIT YOUR DESCRIPTIONS HERE!) 📝 ---
    const memories = [
        { 
            img: "assets/pic1.png", 
            desc: "Literally our first ever outing. You're like the water lantern in my, otherwise, dark gloomy life..." 
        },
        { 
            img: "assets/pic2.png", 
            desc: "First time New York. First time I did not get overwhelmed because I was there with you..." 
        },
        { 
            img: "assets/pic3.png", 
            desc: "From visiting the most north-east point, you've become my Maine..." 
        },
        { 
            img: "assets/pic4.png", 
            desc: "To getting drunk at the southern most point, you are my Flo-ride or die..." 
        },
        { 
            img: "assets/pic5.png", 
            desc: "You're the sun and, quite literally, the light of my life." 
        },
        { 
            img: "assets/pic6.png", 
            desc: "And, most of all you complete me." 
        }
    ];

    let currentSlide = 0;

    // --- ENVELOPE LOGIC ---
    envelope.addEventListener("click", () => {
        envelope.classList.add("open");
        
        setTimeout(() => {
            step1.classList.add("hidden");
            step2.classList.remove("hidden");
        }, 1200);
    });

    // --- ESCAPING "NO" BUTTON LOGIC (WITH COLLISION AVOIDANCE) ---
    const moveNoButton = (e) => {
        if (e) e.preventDefault(); 
        noBtn.style.position = "fixed";
        
        const maxX = window.innerWidth - noBtn.offsetWidth;
        const maxY = window.innerHeight - noBtn.offsetHeight;
        
        // Get the current position of the Yes button
        const yesRect = yesBtn.getBoundingClientRect();
        const buffer = 30; // 30px breathing room so it doesn't touch the Yes button

        let randomX, randomY;
        let isOverlapping = true;

        // Loop to find a coordinate that doesn't overlap with the Yes button
        while (isOverlapping) {
            randomX = Math.floor(Math.random() * maxX);
            randomY = Math.floor(Math.random() * maxY);

            const overlapsX = (randomX + noBtn.offsetWidth > yesRect.left - buffer) && (randomX < yesRect.right + buffer);
            const overlapsY = (randomY + noBtn.offsetHeight > yesRect.top - buffer) && (randomY < yesRect.bottom + buffer);

            // If it doesn't overlap on BOTH axes, it's a safe spot
            if (!(overlapsX && overlapsY)) {
                isOverlapping = false;
            }
        }
        
        noBtn.style.transition = "all 0.1s ease";
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.zIndex = "100"; // Keeps No button on top of other elements
    };

    noBtn.addEventListener("mouseenter", moveNoButton);
    noBtn.addEventListener("touchstart", moveNoButton, { passive: false });
    noBtn.addEventListener("click", moveNoButton);

    // --- TRANSITION TO SLIDESHOW ---
    yesBtn.addEventListener("click", () => {
        step2.classList.add("hidden");
        step3.classList.remove("hidden");
        
        // Load the first slide
        updateSlide();
    });

    // --- SLIDESHOW LOGIC ---
    function updateSlide() {
        slideImg.src = memories[currentSlide].img;
        slideDesc.innerText = memories[currentSlide].desc;
        
        // Change button text on the last slide
        if (currentSlide === memories.length - 1) {
            nextSlideBtn.innerText = "Finish 💖";
        }
    }

    nextSlideBtn.addEventListener("click", () => {
        currentSlide++;
        
        if (currentSlide < memories.length) {
            updateSlide();
        } else {
            step3.classList.add("hidden");
            step4.classList.remove("hidden");
        }
    });
});