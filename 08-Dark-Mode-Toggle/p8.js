let darkbutton = document.querySelector("button");
let body = document.querySelector("body");
let div = document.querySelector("div");
let isDark = false;
darkbutton.addEventListener("click",function()
{

if(!isDark)
{
    body.style.backgroundColor="black";
    darkbutton.style.color="black";
    darkbutton.textContent="Light Mode"
    div.style.color="white";
    isDark = true;


}
else{
    body.style.backgroundColor="white";
    div.style.color="black";
    darkbutton.textContent="Dark Mode";
    darkbutton.style.backgroundColor="white";
    darkbutton.style.color="black"
    isDark = false;
}
})

