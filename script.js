
let hill1 = document.getElementById('hill1');
let hill3 = document.getElementById('hill3');
let hill2 = document.getElementById('hill2');

window.addEventListener('scroll', () => {
    let value = window.scrollY;

    text.style.marginTop = value * 2.5 + 'px';
   
    hill2.style.bottom = value * 1.4 + 'px';
    hill3.style.right = value * -1.4 + 'px';
    hill1.style.left = value * -1.4+'px';
});