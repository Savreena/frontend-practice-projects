let increaseButton = document.querySelector(".inc");
let decreaseButton = document.querySelector(".dec");
let number = document.querySelector(".num");

let count = 0;

increaseButton.addEventListener("click", function()

{
   count = count + 1;
   console.log(count);
   number.textContent = count;
      
});

decreaseButton.addEventListener("click", function()

{

   if(count===0)
   {
    number.textContent = 0;
   }
   else
   {
   count = count - 1;
   console.log(count);
   number.textContent = count;
   }
 
   
});


