let isOn = false;

function toggleLamp(){

    isOn = !isOn;

    if(isOn){

        document.body.classList.add("light");

        gsap.to(".lamp-top",{
            boxShadow:"0 0 80px #ffd700, 0 0 150px rgba(255, 215, 0, 0.3)",
            duration:0.4
        });

    }else{

        document.body.classList.remove("light");

        gsap.to(".lamp-top",{
            boxShadow:"0 0 0px transparent",
            duration:0.4
        });
    }
}