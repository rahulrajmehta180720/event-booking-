function toggleRegisterPassword(){

const password=document.getElementById("regPassword");
const eye=document.getElementById("regEye");

if(password.type==="password"){

password.type="text";
eye.classList.replace("bi-eye","bi-eye-slash");

}else{

password.type="password";
eye.classList.replace("bi-eye-slash","bi-eye");

}

}

function toggleConfirmPassword(){

const password=document.getElementById("confirmPassword");
const eye=document.getElementById("confirmEye");

if(password.type==="password"){

password.type="text";
eye.classList.replace("bi-eye","bi-eye-slash");

}else{

password.type="password";
eye.classList.replace("bi-eye-slash","bi-eye");

}

}