// =====================
// Event Data
// =====================

const events = [

{
id:0,
title:"Music Concert",
category:"Music",
city:"Patna",
date:"25 July 2026",
price:499,
rating:"4.8",
image:"images/music.jpeg"
},

{
id:1,
title:"Tech Workshop",
category:"Workshop",
city:"Delhi",
date:"30 July 2026",
price:299,
rating:"4.6",
image:"images/workshop.jpg"
},

{
id:2,
title:"Wedding Expo",
category:"Wedding",
city:"Jaipur",
date:"5 August 2026",
price:999,
rating:"4.9",
image:"images/wedding.jpg"
},

{
id:3,
title:"Sports Championship",
category:"Sports",
city:"Mumbai",
date:"10 August 2026",
price:699,
rating:"4.7",
image:"images/sports.jpg"
},

{
id:4,
title:"Business Seminar",
category:"Business",
city:"Bangalore",
date:"15 August 2026",
price:399,
rating:"4.5",
image:"images/business.jpg"
},

{
id:5,
title:"Cultural Festival",
category:"Cultural",
city:"Kolkata",
date:"20 August 2026",
price:599,
rating:"4.8",
image:"images/cultural.jpg"
}

];


// =====================
// Events Page
// =====================

const eventsContainer=document.getElementById("eventsContainer");

function displayEvents(eventList){

if(!eventsContainer) return;

const noEvents=document.getElementById("noEvents");

eventsContainer.innerHTML="";

if(eventList.length===0){

noEvents.classList.remove("d-none");

return;

}

noEvents.classList.add("d-none");

eventList.forEach((event,index)=>{

    eventsContainer.innerHTML += `

<div class="col-lg-4 col-md-6">

<div class="event-item">

<img src="../${event.image}" alt="${event.title}">

<div class="event-content">

<h4>${event.title}</h4>

<p>📍 ${event.city}</p>

<p>📅 ${event.date}</p>

<p>⭐ ${event.rating}</p>

<div class="d-flex justify-content-between align-items-center mt-3">

<div class="event-price">

₹${event.price}

</div>

<button
class="wishlist-btn"
onclick="toggleWishlist(this)">

<i class="bi bi-heart"></i>

</button>

</div>

<a href="event-details.html?id=${event.id}"
class="btn btn-primary details-btn mt-3">

View Details

</a>

</div>

</div>

</div>

`;

});

}

displayEvents(events);


// =====================
// Search
// =====================

function filterEvents(){

const searchText=document
.getElementById("searchInput")
.value
.toLowerCase();

const category=document
.getElementById("categoryFilter")
.value;

const filteredEvents=events.filter(event=>{

const matchTitle=event.title
.toLowerCase()
.includes(searchText);

const matchCategory=
category==="All" ||
event.category===category;

return matchTitle && matchCategory;

});

displayEvents(filteredEvents);

}

document
.getElementById("searchInput")
.addEventListener("keyup",filterEvents);

document
.getElementById("categoryFilter")
.addEventListener("change",filterEvents);

document
.getElementById("searchBtn")
.addEventListener("click",filterEvents);

function toggleWishlist(button){

button.classList.toggle("active");

const icon=button.querySelector("i");

if(button.classList.contains("active")){

icon.classList.remove("bi-heart");

icon.classList.add("bi-heart-fill");

}else{

icon.classList.remove("bi-heart-fill");

icon.classList.add("bi-heart");

}

}