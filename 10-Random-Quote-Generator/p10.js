let quote = document.querySelector(".quote");
let button = document.querySelector("button");
let back = document.querySelector("body");

let quotes = [
    "Keep learning every day.",
    "Small steps lead to big results.",
    "Success comes from consistency.",
    "Practice makes progress.",
    "Be good.",
    "Be Happy.",
    "Be consistent"
];

let colors = [
    "blue",
    "red",
    "green",
    "purple",
    "gray",
    "yellow",
    "orange"
];


button.addEventListener("click", function()
{

let randomQuoteIndex = Math.floor(Math.random() * quotes.length);
let randomColorIndex = Math.floor(Math.random() * colors.length);

back.style.background=colors[randomColorIndex];
quote.textContent = quotes[randomQuoteIndex];


});