// ==========================
// Main Wedding Script
// ==========================

document.addEventListener("DOMContentLoaded",()=>{

    const openInviteBtn = document.getElementById("openInvite");
    const content = document.getElementById("content");
    const music = document.getElementById("bgMusic");


    openInviteBtn.addEventListener("click",()=>{


        // เปิด content
        content.style.display = "block";


        // เล่นเพลง
        music.play().catch(()=>{
            console.log("Music blocked");
        });


        // เลื่อนลง
        setTimeout(()=>{

            window.scrollTo({

                top: window.innerHeight,

                behavior:"smooth"

            });

        },200);


    });


});
const opening = document.getElementById("opening-screen");

const enter = document.getElementById("enter-btn");

const content = document.getElementById("content");

enter.addEventListener("click",()=>{

    opening.style.opacity="0";

    setTimeout(()=>{

        opening.style.display="none";

        content.classList.remove("hidden");

    },800);

});