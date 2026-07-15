const events = [

{
title:"Music Concert",
city:"Patna",
date:"25 July 2026",
price:499,
image:"../images/music.jpeg",
description:"Experience an unforgettable night with India's top musicians."
},

{
title:"Tech Workshop",
city:"Delhi",
date:"30 July 2026",
price:299,
image:"../images/workshop.jpg",
description:"Learn the latest technologies from industry experts."
},

{
title:"Wedding Expo",
city:"Jaipur",
date:"5 August 2026",
price:999,
image:"../images/wedding.jpg",
description:"Explore wedding planners, fashion, food and decoration."
},

{
title:"Sports Championship",
city:"Mumbai",
date:"10 August 2026",
price:699,
image:"../images/sports.jpg",
description:"Watch India's biggest sports championship live."
},

{
title:"Business Seminar",
city:"Bangalore",
date:"15 August 2026",
price:399,
image:"../images/business.jpg",
description:"Meet entrepreneurs and business leaders."
},

{
title:"Cultural Festival",
city:"Kolkata",
date:"20 August 2026",
price:599,
image:"../images/cultural.jpg",
description:"Enjoy dance, music and cultural performances."
}

];

const params = new URLSearchParams(window.location.search);

const id = params.get("id");

const event = events[id];

document.getElementById("eventImage").src = event.image;

document.getElementById("eventTitle").innerText = event.title;

document.getElementById("eventCity").innerText = event.city;

document.getElementById("eventDate").innerText = event.date;

document.getElementById("eventPrice").innerText = event.price;

document.getElementById("eventDescription").innerText = event.description;