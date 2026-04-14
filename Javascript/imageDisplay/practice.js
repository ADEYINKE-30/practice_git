const images = document.querySelectorAll('img')
images.forEach((img) =>{
    img.addEventListener('click',()=>{
        img.classList.add('active')
    })
})
