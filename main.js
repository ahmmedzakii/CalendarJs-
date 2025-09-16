// The Main Used Var
let date = new Date();
// Months array
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
// Days array starting with Sunday
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
document.querySelector(".date").innerHTML = date.getDate();
document.querySelector(".day").innerHTML = days[date.getDay()];
document.querySelector(".mounth").innerHTML = months[date.getMonth()];
document.querySelector(".Year").innerHTML = date.getFullYear();

function minutes() {
  let minDate = new Date();
  document.querySelector(".min").innerHTML = minDate.getMinutes();
}

function secondes() {
  let daate = new Date();
  document.getElementById("sec").innerHTML = daate.getSeconds();
}

setInterval(minutes, 60000);
setInterval(secondes, 1000);
secondes();
minutes();
