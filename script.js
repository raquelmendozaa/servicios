let usuario = {};

function guardarDatos() {
    usuario.nombre = document.getElementById('nombre').value;
    usuario.direccion = document.getElementById('direccion').value;
    if(usuario.nombre && usuario.direccion) {
        document.getElementById('bienvenida').style.display = 'none';
    } else {
        alert("Por favor rellena tus datos");
    }
}

function seleccionar(producto, precio) {
    let confirmacion = confirm(`¿Confirmas tu pedido de ${producto} por $${precio} a la dirección: ${usuario.direccion}?`);
    if (confirmacion) {
        alert(`¡Gracias por tu compra, ${usuario.nombre}! Tu pedido llegará pronto.`);
    }
}