// =============================
//  Importación de dependencias
// =============================

// Express es el framework que permite crear el servidor
const express = require("express");

// CORS permite que el frontend pueda comunicarse con este backend
const cors = require("cors");

// Se crea una instancia del servidor usando Express
const servidor = express();


// =============================
//        Middlewares
// =============================

// Habilita CORS para permitir peticiones del frontend
servidor.use(cors());

// Permite recibir y procesar datos en formato JSON desde el frontend
servidor.use(express.json());


// =============================
//        Ruta principal
// =============================

// GET de prueba para confirmar que el servidor funciona
servidor.get("/", (req, res) => {
  res.send("Servidor funcionando correctamente 🔥");
});


// =============================
//        API GET
// =============================

// Ruta que envía un mensaje al frontend
servidor.get("/api/mensaje", (req, res) => {
  res.json({
    mensaje: "GRACIAS PROFE,TQM 🚀"  // <-- aquí cambias el mensaje cuando quieras
  });
});


// =============================
//        API POST
// =============================

// Recibe datos enviados por el frontend y los retorna como confirmación
servidor.post("/api/datos", (req, res) => {
  const datos = req.body; // Datos recibidos desde el frontend (JSON)

  res.json({
    mensaje: "Datos recibidos correctamente",
    datos_recibidos: datos  // Se devuelven los datos recibidos
  });
});


// =============================
//        Inicializar servidor
// =============================

const PORT = 3000; // Puerto donde corre el backend

servidor.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
