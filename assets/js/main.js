/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu")
const navToggle = document.getElementById("nav-toggle")
const navClose = document.getElementById("nav-close")

// menu show
if(navToggle){
    navToggle.addEventListener("click", () => {
        navMenu.classList.add("show-menu")
    })
}
// menu hidden
if(navClose){
    navClose.addEventListener("click", () => {
        navMenu.classList.remove("show-menu")
    })
}


/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll(".nav__link")
const linkAction = () => {
   const navMenu =  document.getElementById("nav-menu")
   navMenu.classList.remove('show-menu')
}
navLink.forEach(
    n => n.addEventListener('click', linkAction())
)



/*=============== SWIPER SHOE ===============*/
const swiperShoes = new Swiper ('.home__swiper', {
  
    loop: true,
    spaceBetween : 32, 
    grabCursor : true,
    pagination : {
        el : '.swiper-pagination',
        clickable: true,
    }
})

/*=============== SHADOW HEADER ===============*/
