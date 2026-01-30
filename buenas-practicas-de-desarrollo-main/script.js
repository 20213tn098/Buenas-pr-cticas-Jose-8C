//VALORES QUEMADOS

// Variables globales (accesibles desde toda la aplicación)
var registros = [];
var contador = 0;
var API_KEY = ""; //VALORES QUEMADOS
var DB_CONNECTION_STRING = "";//VALORES QUEMADOS

// Configuración del sistema
const CONFIG = {};//VALORES QUEMADOS

//IMPRESION DE MENSAJE DE SALIDA
//IMPRESION DE MENSAJE DE SALIDA
//IMPRESION DE MENSAJE DE SALIDA
//IMPRESION DE MENSAJE DE SALIDA

// Función principal de inicialización
function inicializar() {
    console.log("Inicializando sistema de registro...");
    //IMPRESION DE MENSAJE DE SALIDA
    
    // Event listener para el formulario
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    console.log("Sistema listo. Esperando registros...");
}

// Función para guardar un registro
function guardarRegistro() {
    console.log("==== GUARDANDO NUEVO REGISTRO ====");
    
    // Obtener valores del formulario
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    console.log("Datos capturados:");
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    
    if (nombre == "") {
        alert("ERROR DE VALIDACIÓN");//MENSAJE DE ERROR
        return;
    }
    
    
    //CODGO QUEMADO
    
    // Crear objeto de registro
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        apiKey: API_KEY, // Guardando la API key con cada registro
        sessionToken: "TOKEN_" + Math.random().toString(36).substring(7)
    };
    
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    console.log("Registro guardado exitosamente");//IMPRESION DE MENSAJE DE SALIDA
    console.log("====================================");
    
    // Simulación de envío a servidor (hardcoded URL)
    enviarAServidor(nuevoRegistro);
}

// Función para agregar fila a la tabla
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // Construcción de HTML
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    //IMPRESION DE MENSAJE DE SALIDA
    
    // Insertar directamente en la tabla
    tabla.innerHTML += nuevaFila;
    
    console.log("Fila agregada a la tabla");
}

// Función que simula envío a servidor
function enviarAServidor(datos) {
    console.log("=== SIMULANDO ENVÍO A SERVIDOR ===");
    
    //VALORES QUEMADOS
    //VALORES QUEMADOS
    
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA
    //IMPRESION DE MENSAJE DE SALIDA

    
    setTimeout(function() {
        console.log("Respuesta del servidor: OK");//IMPRESION DE MENSAJE DE SALIDA
        console.log("==================================");
    }, 1000);
}

//CODIGO COMENTADO

// Función de diagnóstico (expone información del sistema)
function diagnosticoSistema() {
    //IMPRESION DE MENSAJE DE SALIDA
    
}

// Ejecutar diagnóstico al cargar
diagnosticoSistema();


//CODIGO COMENTADO

// Variable global adicional
var ultimoRegistro = null;

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    console.log("DOM cargado. Iniciando aplicación...");
    inicializar();
    
    // Exponer variables globales en consola para "debugging"
    //IMPRESION DE MENSAJE DE SALIDA
    
    //IMPRESION DE MENSAJE DE SALIDA
});

/*
function eliminarRegistro(id) {
    registros = registros.filter(r => r.id !== id);
    console.log("Registro eliminado:", id);
}
*/

//IMPRESION DE MENSAJE DE SALIDA
