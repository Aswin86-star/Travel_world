const modal = document.getElementById("modal");
const title = document.getElementById("modalTitle");

function searchTrip(){
  alert("Discovering luxury destinations ✨");
}

function openBooking(place){
  title.innerText = "Reserve luxury trip to " + place;
  modal.style.display = "grid";
}

function closeBooking(){
  modal.style.display = "none";
}

// DEAL TIMER
let time = 5 * 60 * 60;
setInterval(() => {
  let h = Math.floor(time / 3600);
  let m = Math.floor((time % 3600) / 60);
  let s = time % 60;
  document.getElementById("timer").innerText = `${h}h ${m}m ${s}s`;
  if(time > 0) time--;
},1000);
