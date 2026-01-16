const botonNombre = document.getElementById("botonNombre");
const botonApellido1 = document.getElementById("botonApellido1");
const botonApellido2 = document.getElementById("botonApellido2");
const parrafo1 = document.getElementById("parrafo1")
const parrafo2 = document.getElementById("parrafo2")
const parrafo3 = document.getElementById("parrafo3")

botonNombre.onclick = function () {
    document.body.style.backgroundColor = "#97f394ff";
    parrafo1.style.color="pink";
}

botonApellido1.onclick = function () {
    document.body.style.backgroundColor = "#95f3eeff";
    parrafo2.style.color="red";
}

botonApellido2.onclick = function () {
    document.body.style.backgroundColor = "#d06bffff";
    parrafo3.style.color="blue";
}