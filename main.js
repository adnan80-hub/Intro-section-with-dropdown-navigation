let features = document.querySelector(".features");
let dropMenu = document.querySelector(".drop-menu");
let dropMenuTwo = document.querySelector(".drop-menu-two");
let arrow = document.querySelector(".icon-arrow");
let arrowTwo = document.querySelector(".icon-arrow-two");
let company = document.querySelector(".company");
let menuBar = document.querySelector(".menu-bar");
let menuClose = document.querySelector(".menu-close");
let nav = document.querySelector(".navi");

console.log(nav)

features.onclick = function () {
    if (dropMenu.classList.contains("hide")) {
        dropMenu.classList.remove("hide");
        arrow.src = "images/icon-arrow-up.svg";
    } else {
        dropMenu.classList.add("hide");
        arrow.src = "images/icon-arrow-down.svg";
    }
}

company.onclick = function () {
    if (dropMenuTwo.classList.contains("hide")) {
        dropMenuTwo.classList.remove("hide");
        arrowTwo.src = "images/icon-arrow-up.svg";
    } else {
        dropMenuTwo.classList.add("hide");
        arrowTwo.src = "images/icon-arrow-down.svg";
    }
}

menuBar.onclick = function () {
    nav.style.cssText = " opacity:1; right: 0; width: 50%; transform: translateX(0); box-shadow: 0 0 0 600px hsl(0deg 0% 8% / 53%); ";

}

menuClose.onclick = function () {
    nav.style.cssText = " opacity: 0; width: 0%; box-shadow: 0 0 0 0 hsl(0deg 0% 8% / 53%);"
}