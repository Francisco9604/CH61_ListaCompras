const txtName = document.getElementById("Name");
const txtNumber = document.getElementById("Number");
const btnAgregar = document.getElementById("btnAgregar");
const alertValidacionesTexto  = document.getElementById("alerttaValidacionesTexto");
const alertValidaciones = document.getElementById("alertaValidaciones");
const contadorProductos = document.getElementById("contadorProductos");
const productosTotal = document.getElementById("productosTotal"):

let cont =0;
let totalEnProductos =0;

function validarCantidad(cantidad){
    if(cantidad.length==0){
        return false;
    }//lenght==0
    if(isNaN(cantidad)){
        return false;
    }//isNaN
    if(Number(cantidad)<=0){
        return false;
    }//<=0
    return true;
}//validarCantidad
function = getPrecio(){
    return Math.round(Math.random()*1000)/100;
}//getPrecio

btnAgregar.addEventListener("click", function(event){
        event.preventDefault();
        let isValid = true;
        txtName.style.border="";
        txtNumber.style.border="";
        alertValidacionesTexto.innerHTML="";
        alertValidaciones.style.display = "none";
    if (txtName.value.length<3){
        txtName.style.border="solid medium red";
        alertValidacionesTexto.innerHTML=
                   "<strongEl nombre del producto no es correcto</strong>"
        alertValidaciones.style.display = "block";
        isValid =false;
    }//Name < 3
    if(! validarCantidad(txtNumber.value)){
        txtNumber.style.border = "solid medium red";
    alertValidacionesTexto.innerHTML= "<strong>La cantidad no es correcta</strong>";
        alertValidaciones.style.display = "block";
    }//!validarCantidad


if(isValid){
    let precio = getPrecio();
    console.log(precio);
    cont++;
    totalEnProductos += Number(txtNumber.value);


    contadorProductos.innerText = cont;
    productosTotal.innerText = totalEnProductos;
    precioTotal.innerText = new Intl.NumberFormat("es-MX", 
                    { style: "currency", currency: "MXN" }).format(costoTotal); ;


}//isValid
    
});