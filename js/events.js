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