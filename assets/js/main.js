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

navLink.forEach(
    n => n.addEventListener('click', linkAction)
)

const linkAction = () => {
   const navMenu =  document.getElementById("nav-menu")
   navMenu.classList.remove('show-menu')
}

/*=============== SWIPER SHOE ===============*/
const swiper = new Swiper ('.swiper', {
    direction : "vertical", 
    loop: true,
    
    pagination : {
        el : '.swiper-pagination',
    },
    navigation : {
        nextEl: ".swiper-button-next", 
        prevEl: '.swiper-button-prev',
    },
    scrollbar: {
        el : '.swiper-scrollbar',
    }
})

/*=============== SHADOW HEADER ===============*/
