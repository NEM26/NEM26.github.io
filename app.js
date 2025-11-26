// =====================================================
//      Selección del contenedor donde mostrar respuesta
// =====================================================

// Caja donde se mostrará la respuesta del backend
const box = document.getElementById("respuesta");


// =====================================================
//                PETICIÓN GET AL BACKEND
// =====================================================

// Cuando se presiona el botón con id="btnGet"
document.getElementById("btnGet").addEventListener("click", () => {

    // Se hace una solicitud GET al backend
    fetch("http://localhost:3000/api/mensaje")

        // Se convierte la respuesta a JSON
        .then(res => res.json())

        // Se muestra en pantalla
        .then(data => {
            box.textContent = JSON.stringify(data, null, 2);
        });
});


// =====================================================
//                PETICIÓN POST AL BACKEND
// =====================================================

// Cuando se presiona el botón con id="btnPost"
document.getElementById("btnPost").addEventListener("click", () => {

    // Envío de datos al backend mediante POST
    fetch("http://localhost:3000/api/datos", {
        method: "POST", // Tipo de petición
        headers: { "Content-Type": "application/json" }, // Indicamos JSON
        body: JSON.stringify({
            nombre: "Nemrod",
            edad: 19,
            estado: "salvando el semestre" // Puedes cambiarlo cuando quieras
        })
    })

    // Convertimos la respuesta a JSON
    .then(res => res.json())

    // Mostramos el resultado en la caja de texto
    .then(data => {
        box.textContent = JSON.stringify(data, null, 2);
    });
});
