let input = document.querySelector("input");
let button = document.querySelector("button");
let list = document.querySelector("ul");

button.addEventListener("click",function()
{
console.log(input.value);
let item = document.createElement("li");
if(input.value==="")
{
   return
}

    item.textContent=input.value;
    
list.append(item);

input.value="";




})