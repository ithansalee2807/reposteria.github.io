document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("msg").innerText = "Mensaje enviado (modo prueba)";
});
