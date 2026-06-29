// ===============================
// RSVP SYSTEM
// FLOOK & PIM
// ===============================


const ENDPOINT =
"https://script.google.com/macros/s/AKfycbzztbWsxecjf72YIKhc48XUQsEmJPwxDxoQXzTre8nHRkAJ9wG0ZISlbMFvFSqIKNZl/exec";


const form = document.getElementById("rsvpForm");


form.addEventListener("submit", async (e)=>{


    e.preventDefault();


    const button = form.querySelector("button");


    const data = {

        name:
        document.getElementById("name").value,

        phone:
        document.getElementById("phone").value,

        guests:
        document.getElementById("guests").value,

    };


    // เปลี่ยนปุ่มตอนส่ง

    button.disabled = true;

    button.innerHTML = "กำลังส่ง...";


    try{


        await fetch(

            ENDPOINT,

            {

                method:"POST",

                mode:"no-cors",

                body:JSON.stringify(data)

            }

        );


        showSuccess();


        form.reset();



    }
    catch(error){


        console.error(error);


        alert(
            "ส่งข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง"
        );


    }


    finally{


        button.disabled = false;

        button.innerHTML =
        "ยืนยันการเข้าร่วม";


    }


});



// ===============================
// SUCCESS POPUP
// ===============================


function showSuccess(){


    const popup = document.createElement("div");


    popup.className="success-popup";


    popup.innerHTML=`

        <div class="popup-box">

            <h2>❤️</h2>

            <h3>ขอบคุณครับ</h3>

            <p>
            แล้วพบกันในวันสำคัญของเรา
            </p>

            <button onclick="this.parentElement.parentElement.remove()">
            ปิด
            </button>

        </div>

    `;


    document.body.appendChild(popup);


}
