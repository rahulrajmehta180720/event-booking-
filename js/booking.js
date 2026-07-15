// ==============================
// Ticket Price
// ==============================

const ticketPrice = 499;
let ticketCount = 1;

// ==============================
// Elements
// ==============================

const plusBtn = document.getElementById("plusBtn");
const minusBtn = document.getElementById("minusBtn");

const ticketText = document.getElementById("ticketCount");
const totalPrice = document.getElementById("totalPrice");
const summaryTickets = document.getElementById("summaryTickets");

const confirmBooking = document.getElementById("confirmBooking");

// ==============================
// Update Price
// ==============================

function updatePrice(){

ticketText.innerText = ticketCount;

summaryTickets.innerText = ticketCount;

totalPrice.innerText = ticketCount * ticketPrice;

}

// ==============================
// Plus Button
// ==============================

plusBtn.addEventListener("click",()=>{

ticketCount++;

updatePrice();

});

// ==============================
// Minus Button
// ==============================

minusBtn.addEventListener("click",()=>{

if(ticketCount>1){

ticketCount--;

updatePrice();

}

});

// ==============================
// Confirm Booking
// ==============================

confirmBooking.addEventListener("click",()=>{

const name=document.getElementById("fullName").value.trim();

const email=document.getElementById("email").value.trim();

const phone=document.getElementById("phone").value.trim();

const agree=document.getElementById("agree").checked;

// Validation

if(name===""){

alert("Please enter your name.");

return;

}

if(email===""){

alert("Please enter your email.");

return;

}

if(phone===""){

alert("Please enter your phone number.");

return;

}

if(phone.length!==10 || isNaN(phone)){

alert("Enter a valid 10-digit phone number.");

return;

}

if(!agree){

alert("Please accept the Terms & Conditions.");

return;

}

// Success

window.location.href="booking-success.html";

});