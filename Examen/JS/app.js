const btnguardar = document.querySelector(".btnguardar");
const nombre = document.querySelector(".nombre");
const email = document.querySelector(".email");
const edad = document.querySelector(".edad");
const pais = document.querySelector(".pais");
const datoguardado = document.querySelector(".datoguardado");
const datoguardado2 = document.querySelector(".datoguardado2");
const datoguardado3 = document.querySelector(".datoguardado3");
const datoguardado4 = document.querySelector(".datoguardado4");
let mensaje = document.getElementById("mensaje");


const textoguardado = localStorage.getItem("texto");
if(textoguardado!=""){
    datoguardado.textContent = `Nombre: ${textoguardado}`;
}

const textoguardado2 = localStorage.getItem("texto2");
if(textoguardado2!=""){
    datoguardado2.textContent = `Email: ${textoguardado2}`;
}

const textoguardado3 = localStorage.getItem("texto3");
if(textoguardado3!=""){
    datoguardado3.textContent = `Nombre: ${textoguardado3}`;
}

const textoguardado4 = localStorage.getItem("texto4");
if(textoguardado4!=""){
    datoguardado4.textContent = `Nombre: ${textoguardado4}`;
}

btnguardar.addEventListener("click", ()=>{
    const texto = nombre.value;
    const texto2 = email.value;
    const texto3 = edad.value;
    const texto4 = pais.value;

    if(texto!=""){
        localStorage.setItem('texto', texto);
        datoguardado.textContent = `${texto}`;
    }else{
        mensaje.innerHTML = "<p>Debes llenar todos los campos</p>"
    }

    if(texto2!=""){
        localStorage.setItem('texto2', texto2);
        datoguardado2.textContent = `${texto2}`;
    }else{
        mensaje.innerHTML = "<p>Debes llenar todos los campos</p>"
    }

    if(texto3!=""){
        localStorage.setItem('texto3', texto3);
        datoguardado3.textContent = `${texto3}`;
    }else{
        mensaje.innerHTML = "<p>Debes llenar todos los campos</p>"
    }

    if(texto4!=""){
        localStorage.setItem('texto4', texto4);
        datoguardado4.textContent = `${texto4}`;
    }else{
        mensaje.innerHTML = "<p>Debes llenar todos los campos</p>"
    }

})