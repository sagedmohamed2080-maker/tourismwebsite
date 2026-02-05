const images=[
"https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/The_Pyramids_of_Giza%2C_Cairo%2C_Egypt.JPG/250px-The_Pyramids_of_Giza%2C_Cairo%2C_Egypt.JPG",
"https://www.presidency.eg/media/93241/4e124e748140975c3b6b1b24f5bjpg.jpg",
"https://tourismdailynews.com/wp-content/uploads/2025/04/2-3-660x330.jpeg"

];
let i=0;
const slide=document.getElementById("slide");
slide.src=images[i];
setInterval(()=>{

i++;
if(i>=images.length){
i=0;

}
slide.src=images[i];

},3000);

