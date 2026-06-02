

var imagenes =[
    "img/1.jpg",
    "img/2.jpg",
    "img/3.jpg",
    "img/4.jpg",
    "img/5.jpg",
    "img/6.jpg",
    "img/7.jpg",
];
var i=0;
document.getElementById("siguiente").addEventListener("click", () =>{
    if (i<8){i++;}
    document.getElementById("img").setAttribute("src", imagenes[i]);

})

document.getElementById("anterior").addEventListener("click", () =>{
    if (i>0){i--;}
    document.getElementById("img").setAttribute("src", imagenes[i]);
})