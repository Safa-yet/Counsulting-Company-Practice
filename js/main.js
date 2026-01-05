/*================
    PreLoader
    =================== */
let preLoad = document.querySelector("#preloader");

window.addEventListener("load", function(){
    this.setTimeout(function(){
        preLoad.style.display="none";
    },)
})

/*=============
      Search Btn 
===================*/

let srcBox=document.querySelector(".searchBox");
let srcBtn=document.querySelector(".searchBtn");

srcBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  srcBox.classList.toggle("show-menu");

});

/*===============
     Toggle Btn   
=============== */


let toggleNav=document.getElementById("toggleNavbar");
let toggleBtn=document.getElementById("toggleBtn");

let btn = document.querySelector("#toggleBtn");
let box = document.querySelector("#toggleNavbar");

btn.addEventListener("click", (e) => {
  box.classList.toggle("active");
});


/*================
Splide slider 
====================*/

  new Splide( '.splide', {
  type    : 'loop',
  perPage : 1,
  autoplay: true,
} ).mount();
  


var splide = new Splide( '.splide', {
  perPage : 3,
  cover   : true,
  height  : '10rem',
  lazyLoad: 'nearby',
  breakpoints: {
    height: '6rem',
  },
} );

splide.mount();