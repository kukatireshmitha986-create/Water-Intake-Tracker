const API =
"http://localhost:5000";


let history = [];

let waterChart;


let goal =
Number(localStorage.getItem("goal"))
|| 2000;





window.onload = function(){


    loadNavbarProfile();

    loadWaterHistory();

    updateStreak();


};









// ================================
// PROFILE NAVBAR
// ================================


function loadNavbarProfile(){


    let name =
    localStorage.getItem("name")
    || "User";



    let navName =
    document.getElementById(
        "navUsername"
    );



    if(navName){

        navName.innerHTML=name;

    }




    let username =
    document.getElementById(
        "username"
    );



    if(username){

        username.innerHTML=name;

    }




    let image =
    localStorage.getItem(
        "profileImage"
    );



    let img =
    document.getElementById(
        "navProfileImage"
    );



    if(img && image){

        img.src=image;

    }



}








function openProfile(){

    window.location.href =
    "profile.html";

}









// ================================
// ADD WATER
// ================================


async function addWater(amount){


    let token =
    localStorage.getItem(
        "token"
    );



    await fetch(

    API+"/api/water/add",

    {

        method:"POST",


        headers:{


            "Content-Type":
            "application/json",


            "Authorization":
            "Bearer "+token


        },


        body:JSON.stringify({

            amount:amount

        })

    });


    loadWaterHistory();


}









// ================================
// CUSTOM WATER
// ================================


function addCustomWater(){



    let amount =

    Number(

    document.getElementById(
        "customAmount"
    ).value

    );



    if(amount>0){

        addWater(amount);

    }


}









// ================================
// LOAD HISTORY
// ================================


async function loadWaterHistory(){


    let token =
    localStorage.getItem(
        "token"
    );



    let response =

    await fetch(

    API+"/api/water/history",

    {


    headers:{


        "Authorization":
        "Bearer "+token


    }


    });



    history =
    await response.json();



    updateDashboard();

    displayHistory();

    loadChart();


}









// ================================
// DASHBOARD
// ================================


function updateDashboard(){


    let total=0;



    history.forEach(item=>{


        total += item.amount;


    });




    let percentage =

    Math.min(

    (total/goal)*100,

    100

    );



    document.getElementById(
        "currentWater"
    ).innerHTML =
    total+" ml";



    document.getElementById(
        "goalDisplay"
    ).innerHTML =
    goal+" ml";



    document.getElementById(
        "remaining"
    ).innerHTML =
    (goal-total)+" ml";



    document.getElementById(
        "percentage"
    ).innerHTML =
    Math.round(percentage)+"%";



    document.getElementById(
        "progressBar"
    ).style.width =
    percentage+"%";


}









// ================================
// HISTORY
// ================================


function displayHistory(){


    let list =
    document.getElementById(
        "historyList"
    );



    if(!list)return;



    list.innerHTML="";




    history.reverse()
    .forEach(item=>{


        let li =
        document.createElement(
            "li"
        );



        li.innerHTML =

        item.date+

        " - "+

        item.amount+

        " ml";



        list.appendChild(li);


    });


}









// ================================
// GRAPH
// ================================


function loadChart(){



    let canvas =
    document.getElementById(
        "waterChart"
    );



    if(!canvas)return;




    let labels =

    history.map(

    item=>item.date

    );



    let values =

    history.map(

    item=>item.amount

    );





    if(waterChart){

        waterChart.destroy();

    }





    waterChart =

    new Chart(

    canvas,

    {


        type:"bar",


        data:{


            labels:labels,


            datasets:[{


                label:
                "Water Intake (ml)",


                data:values


            }]



        },


        options:{


            responsive:true,


            scales:{


                y:{


                    beginAtZero:true


                }


            }


        }


    });


}









// ================================
// RESET
// ================================


async function resetWater(){


    let confirmReset =

    confirm(
    "Delete all water records?"
    );



    if(!confirmReset)return;




    let token =

    localStorage.getItem(
        "token"
    );




    let response =

    await fetch(

    API+"/api/water/reset",

    {


        method:"DELETE",


        headers:{


        "Authorization":

        "Bearer "+token


        }


    });



    let data =
    await response.json();



    alert(
        data.message
    );



    loadWaterHistory();



}









// ================================
// DARK MODE
// ================================


function toggleDarkMode(){


    document.body.classList.toggle(
        "dark"
    );


}









// ================================
// LOGOUT
// ================================


function logout(){


    localStorage.clear();


    window.location.href =
    "login.html";


}