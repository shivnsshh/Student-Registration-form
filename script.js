function validateForm(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let age = document.getElementById("age").value;
let course = document.getElementById("course").value;

if(name == ""){
alert("Please enter your name");
return false;
}

if(email == "" || !email.includes("@")){
alert("Enter a valid email");
return false;
}

if(age == "" || age < 18){
alert("Age must be 18 or above");
return false;
}

if(course == "Select"){
alert("Please select a course");
return false;
}

alert("Registration Successful!");

return true;

}