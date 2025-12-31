

document.getElementById("menu-bar").addEventListener("click",()=>{
    document.querySelector(".nav-link").classList.add("show-nav");
    document.querySelector("body").style.overflow="hidden";//disable scrolls
});

//slider codes
var imageSlides= [...document.querySelectorAll(".slider-container .slide")];
document.getElementById("angle-right")?.addEventListener("click",function(){
   showOtherImages("next");
});
document.getElementById("angle-left")?.addEventListener("click",function(){
    showOtherImages("prev");
 });
function showOtherImages(direction){
    var imageShowing=imageSlides.find(i=>i.classList.contains("slide-show"));
    if(direction==="next"){
        if(imageShowing.nextElementSibling?.tagName==="FIGURE"){
            imageShowing.classList.remove("slide-show");
            imageShowing.nextElementSibling.classList.add("slide-show");
         }
    }
    else{
        
        if(imageShowing.previousElementSibling.tagName==="FIGURE"){
            console.log("previous clicked") 
            imageShowing.classList.remove("slide-show");
            imageShowing.previousElementSibling.classList.add("slide-show");
         }else console.log(imageShowing.previousElementSibling    )
    }
}

document.getElementById("about-us").addEventListener("click",()=>{
    document.getElementsByClassName("sub-menu-about")[0].style.display='block';
});
document.querySelector(".nav-link .fa-times").addEventListener("click",function(){
    this.parentNode.classList.remove("show-nav");
    document.querySelector("body").style.overflow="visible";//disable scrolls
});





