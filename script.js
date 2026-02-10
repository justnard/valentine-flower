const btn = document.getElementById("openBtn");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const container = document.getElementById("petalContainer");
const sparkles = document.getElementById("sparkles");
const music = document.getElementById("bgMusic");
const textBox = document.getElementById("typeText");

// Transition
btn.addEventListener("click", () => {
    page1.classList.add("hidden");

    setTimeout(()=>{
        page2.classList.remove("hidden");
        music.play();
        startPetals();
        startSparkles();
        typeMessage();
    }, 800);
});

// Falling petals
function startPetals(){
    setInterval(()=>{
        const petal = document.createElement("div");
        petal.classList.add("falling");
        petal.style.left = Math.random()*100+"vw";
        petal.style.animationDuration = (3+Math.random()*3)+"s";
        container.appendChild(petal);
        setTimeout(()=>petal.remove(),6000);
    },200);
}

// Sparkles
function startSparkles(){
    setInterval(()=>{
        const s = document.createElement("div");
        s.classList.add("spark");
        s.style.left = Math.random()*100+"vw";
        s.style.top = Math.random()*100+"vh";
        sparkles.appendChild(s);
        setTimeout(()=>s.remove(),1000);
    },100);
}

// Typewriter message
const msg = "I may not afford real flowers, but I made this just for you ❤️";

function typeMessage(){
    let i=0;
    const interval=setInterval(()=>{
        textBox.textContent += msg[i];
        i++;
        if(i>=msg.length) clearInterval(interval);
    },40);
}
