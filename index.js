const yesBtn = document.querySelector("#yesBtn");

yesBtn.addEventListener("click", function () {
    alert ("AJAJAJJAJAJ lol que mal, me lastima tu elección precioso, pero toco aceptar, te amo muchote, que fluya lo que tenga que fluyar, pero que sea conmigo pe, a la proxima me aceptas si?")
});

const noBtn = document.querySelector("#noBtn");

noBtn.addEventListener("mouseover",function() {
    const randomX = parseInt(Math.random()*100);
    const randomY = parseInt(Math.random()*100);
    noBtn.style.setProperty("top",randomY+"%");
    noBtn.style.setProperty("left",randomX+"%");
    noBtn.style.setProperty("transform",`translate(-${randomX}%,-${randomY}%)`);
});