let botonCambiar = document.querySelector('.BotonSesion');
botonCambiar.addEventListener("click", function(){
    this.innerText =" Cerrar sesión";
})

let botoneliminar = document.querySelector('.botonDefinicion');
botoneliminar.addEventListener("click", function(){
    this.remove();
})

let alertamegusta =document.querySelector('.BotonMegustaGato');
alertamegusta.addEventListener("click", function(){
    alert("Te gusto Gato Atigrafo");
});

let alertamegustaperro = document.querySelector('.BotonMegustaPerro');
alertamegustaperro.addEventListener("click", function(){
    alert("Te gusto Golden Retriever");
});

let MegustaPerro = document.querySelector('.BotonMegustaPerro');
let ConteoPerro = document.querySelector('.ContadorPerro');
let Conteo = 0;
MegustaPerro.addEventListener("click", function() {
    Conteo++;
ConteoPerro.innerText = Conteo
})

let MegustaGato = document.querySelector('.BotonMegustaGato');
let ConteoGato = document.querySelector('.ContadorGato');
let Contador = 0;
MegustaGato.addEventListener("click", function() {
    Contador++;
ConteoGato.innerText = Contador
})
