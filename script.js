// Show Password Feature

let showPass = document.getElementById("showPass");

let password = document.getElementById("password");

showPass.addEventListener("change", function(){

    if(password.type === "password"){

        password.type = "text";
    }

    else{

        password.type = "password";
    }

});


// Save Data Function

function saveData(){

    let firstName =
    document.getElementById("firstName").value;

    let lastName =
    document.getElementById("lastName").value;

    let profession =
    document.getElementById("profession").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;


    if(firstName === "" ||
       lastName === "" ||
       profession === "" ||
       email === "" ||
       password === ""){

        document.getElementById("message").innerHTML =
        "Please fill all fields";

        document.getElementById("message").style.color =
        "yellow";
    }

    else{

        // Save Data

        localStorage.setItem("First Name", firstName);

        localStorage.setItem("Last Name", lastName);

        localStorage.setItem("Profession", profession);

        localStorage.setItem("Email", email);

        localStorage.setItem("Password", password);


        document.getElementById("message").innerHTML =
        "Profile Saved Successfully!";

        document.getElementById("message").style.color =
        "#00ff99";
    }

}