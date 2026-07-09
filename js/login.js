function togglePassword(){

const password=document.getElementById("password");

const eye=document.getElementById("eyeIcon");

if(password.type==="password"){

password.type="text";

eye.classList.remove("bi-eye");

eye.classList.add("bi-eye-slash");

}

else{

password.type="password";

eye.classList.remove("bi-eye-slash");

eye.classList.add("bi-eye");

}

}