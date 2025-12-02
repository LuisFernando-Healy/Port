// socketModel.js - Se encarga de la lógica de distribución de datos (Modelo)

let ioInstance = null;

// Inicializa la instancia de Socket.IO
module.exports.initSocket = (ioServer) => {
    ioInstance = ioServer;
    
    // Configuración de la conexión del frontend
    ioInstance.on('connection', (socket) => {
        console.log('frontend conectado por Socket.IO:', socket.id);

        socket.on('disconnect', () => {
            console.log('Cliente desconectado:', socket.id);
        });
    });
};

// Función clave: El Controlador la llama para enviar los datos a la Vista
module.exports.emitSensorUpdate = (data) => {
    if (ioInstance) {
        ioInstance.emit('sensor_update', data);
        console.log(`[MODELO] Dato distribuido vía Socket.IO: Temp=${data.temperature}°C`);
        console.log(`[MODELO] Dato distribuido vía Socket.IO: Hum=${data.humidity}%`);
    } else {
        console.error('Socket.IO no inicializado.');
    }
};