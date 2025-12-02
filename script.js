document.addEventListener('DOMContentLoaded', () => {
    const textElement = document.querySelector('.hello-text');
    let opacity = 1;
    let increasing = true; 


    const minOpacity = 0.2;
    const maxOpacity = 1;
    const opacityStep = 0.01;


    function animateText() {
        if (increasing) {
            opacity += opacityStep;
            if (opacity >= maxOpacity) increasing = false; 
        } else {
            opacity -= opacityStep;
            if (opacity <= minOpacity) increasing = true; 
        }


        textElement.style.opacity = opacity;

        
        requestAnimationFrame(animateText);
    }

  
    animateText();
});
