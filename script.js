function updateClock(){

const now = new Date();

let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();

let ampm = "AM";

if(hours >= 12){
    ampm = "PM";
}

hours = hours % 12;

if(hours == 0){
    hours = 12;
}

hours = hours < 10 ? "0"+hours : hours;
minutes = minutes < 10 ? "0"+minutes : minutes;
seconds = seconds < 10 ? "0"+seconds : seconds;

const days = [
"Sunday",
"Monday",
"Tuesday",
"Wednesday",
"Thursday",
"Friday",
"Saturday"
];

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
"December"
];

document.getElementById("hours").innerHTML = hours;
document.getElementById("minutes").innerHTML = minutes;
document.getElementById("seconds").innerHTML = seconds;
document.getElementById("ampm").innerHTML = ampm;

document.getElementById("day").innerHTML = days[now.getDay()];
document.getElementById("month").innerHTML = months[now.getMonth()];
document.getElementById("date").innerHTML = now.getDate();
document.getElementById("year").innerHTML = now.getFullYear();

}

setInterval(updateClock,1000);

updateClock();