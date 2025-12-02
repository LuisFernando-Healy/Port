// index.js - Inicialización y Enrutamiento (Estructura)

const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

// Importar módulos MVC
const socketModel = require('./src/models/socketModel');
const dataController = require('./src/controllers/dataControllers');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: { origin: "*", methods: ["GET", "POST"] }
});
const PORT = 3000;

// --- CONFIGURACIÓN DE EXPRESS ---
app.use(express.json()); // Middleware para leer el JSON del ESP32

// --- INICIALIZACIÓN DE MÓDULOS ---
socketModel.initSocket(io); 


app.post('/api/data', dataController.handlePostData); 


server.listen(PORT, () => {
    console.log(`Servidor Express MVC escuchando en el puerto ${PORT}`);
});