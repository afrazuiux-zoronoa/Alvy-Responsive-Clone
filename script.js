let menu = document.querySelector('#menu');

let menu_items = document.querySelector('.menu-items');

menu.addEventListener('click', function () {
    menu_items.classList.toggle('active');

    let icon = menu.querySelector('i');
    if (icon.classList.contains('ri-menu-line')) {
        icon.classList.remove('ri-menu-line');
        icon.classList.add('ri-close-line');
    } else {
        icon.classList.remove('ri-close-line');
        icon.classList.add('ri-menu-line');
    }
});

let toTop = document.querySelector('.footer-last .btn');
toTop.addEventListener('click', function (e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})