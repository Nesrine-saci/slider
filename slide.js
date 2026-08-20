let currentindex=0;
const slides=document.querySelectorAll(".slide");
const dots=document.querySelectorAll(".dot");
function showSlide(index)
{
    slides.forEach((slide,i)=>{
        slide.classList.remove("active");
        dots[i].classList.remove("active");

    })

    slides[index].classList.add("active");
    dots[index].classList.add("active");

}

const prevbtn=document.querySelector(".previous");
const nextbtn=document.querySelector(".next");
function prevslide()
{
    currentindex--;
    if(currentindex<0)
    {
        currentindex=3;
    }
    
    showSlide(currentindex);
}

function nextslide()
{
    currentindex++;
    if(currentindex>slides.length-1)
    {
        currentindex=0;
    }
    showSlide(currentindex);
}

prevbtn.addEventListener("click",prevslide);
nextbtn.addEventListener("click",nextslide);


dots.forEach((dot,index)=>{
    dot.addEventListener("click",function (){
        currentindex=index;
        showSlide(currentindex);
    })
})

setInterval(function() {
    nextslide();
},1000)

