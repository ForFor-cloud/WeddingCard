const petals = [
    "images/petals/petal1.png",
    "images/petals/petal2.png",
    "images/petals/petal3.png",
];

const container = document.createElement("div");
container.id = "petals";
document.body.appendChild(container);

function createPetal(){

    const petal=document.createElement("img");

    petal.src=petals[Math.floor(Math.random()*petals.length)];

    petal.className="petal";

    petal.style.left=Math.random()*100+"vw";

    petal.style.width=(18+Math.random()*30)+"px";

    petal.style.animationDuration=(8+Math.random()*6)+"s";

    petal.style.animationDelay=Math.random()*2+"s";

    petal.style.transform=`rotate(${Math.random()*360}deg)`;

    container.appendChild(petal);

    setTimeout(()=>{
        petal.remove();
    },15000);

}

setInterval(createPetal,250);