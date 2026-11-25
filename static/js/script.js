let ftr = document.querySelector('footer');
let hideftr = document.getElementById('hide-ftr');
let showftr = document.getElementById('show-ftr');
let logo = document.querySelector('.logo');

function showFooter() {
	ftr.classList.add('slide-up');
	showftr.style.display = "none";
	hideftr.style.display = "block";
}

function hideFooter() {
	ftr.classList.remove('slide-up');
	showftr.style.display = "block";
	hideftr.style.display = "none";
}

function hideFlash() {
    let flashBox = document.getElementById('flash-box');
    if (flashBox) {
        flashBox.style.display = "none";
    }
}