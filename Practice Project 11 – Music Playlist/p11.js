let song = document.querySelector(".song");
let nextButton = document.querySelector(".next");
let prevButton = document.querySelector(".prev");
let random = document.querySelector(".ran");

let songs = [
    "Dhun",
    "O Maahi",
    "Kesariya",
    "Satranga",
    "Apna Bana Le"
];


let currentSong = 0;
nextButton.addEventListener("click", function(){

    currentSong++;

    if (currentSong === songs.length) {

        currentSong = 0;

    }

    song.textContent = songs[currentSong];
})
    
prevButton.addEventListener("click", function(){
currentSong--;
 if(currentSong < 0)
   {
    currentSong = songs.length - 1;
    
   }
   song.textContent = songs[currentSong];
  

});

random.addEventListener("click", function(){

  
let randomIndex = Math.floor(Math.random() * songs.length);
song.textContent = songs[randomIndex];

});