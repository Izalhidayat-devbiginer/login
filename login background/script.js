const wrapper= document.querySelector('.wrapper');
const loginLink= document.querySelector('.login-Link');
const registerlink= document.querySelector('.register-Link');
const btnpopup= document.querySelector('.btnlogin-pop-up');
const iconclose= document.querySelector('.icon-close');

registerLink.addEventListener('click', ()=> {
    wrapper.classList.add('active');
})


loginLink.addEventListener('click', ()=> {
    wrapper.classList.remove('active');
})

btnpopup.addEventListener('click', ()=> {
    wrapper.classList.add('active-pop-up');
})

iconclose.addEventListener('click', ()=> {
    wrapper.classList.remove('active-pop-up');
})