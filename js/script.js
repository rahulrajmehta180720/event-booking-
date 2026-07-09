const events = [

{
title:"Music Concert",
city:"Patna",
date:"25 July 2026",
price:499,
rating:"4.8",
image:"images/music.jpg"
},

{
title:"Tech Workshop",
city:"Delhi",
date:"30 July 2026",
price:299,
rating:"4.6",
image:"images/workshop.jpg"
},

{
title:"Wedding Expo",
city:"Jaipur",
date:"5 August 2026",
price:999,
rating:"4.9",
image:"images/wedding.jpg"
},

{
title:"Sports Championship",
city:"Mumbai",
date:"10 August 2026",
price:699,
rating:"4.7",
image:"images/sports.jpg"
},

{
title:"Business Seminar",
city:"Bangalore",
date:"15 August 2026",
price:399,
rating:"4.5",
image:"images/business.jpg"
},

{
title:"Cultural Festival",
city:"Kolkata",
date:"20 August 2026",
price:599,
rating:"4.8",
image:"images/cultural.jpg"
}

];

const homeContainer = document.getElementById("eventContainer");

if(homeContainer){

events.forEach(event=>{

homeContainer.innerHTML += `

<div class="col-lg-4 col-md-6">

<div class="card event-card">

<img src="${event.image}" class="card-img-top">

<div class="event-body">

<h4 class="event-title">${event.title}</h4>

<p class="event-info">📍 ${event.city}</p>

<p class="event-info">📅 ${event.date}</p>

<p class="event-info">⭐ ${event.rating}</p>

<div class="price">₹${event.price}</div>

<button class="btn btn-primary book-btn">

Book Now

</button>

</div>

</div>

</div>

`;

});

}

const eventsContainer = document.getElementById("eventsContainer");

if(eventsContainer){

events.forEach(event=>{

eventsContainer.innerHTML += `

<div class="col-lg-4 col-md-6">

<div class="event-item">

<img src="../${event.image}">

<div class="event-content">

<h4>${event.title}</h4>

<p>📍 ${event.city}</p>

<p>📅 ${event.date}</p>

<p>⭐ ${event.rating}</p>

<div class="event-price">

₹${event.price}

</div>

<button class="btn btn-primary details-btn">

View Details

</button>

</div>

</div>

</div>

`;

});

}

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