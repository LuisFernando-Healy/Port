

const socketModel = require('../models/socketModel');

// Función que maneja la ruta POST /api/data
module.exports.handlePostData = (req, res) => {
    // 1. Obtener datos de la petición (Entrada)
    const { humidity, temperature,gas } = req.body; 


    // 2. Validación (Lógica del Controlador)
    if (humidity === undefined || temperature === undefined  || gas === undefined) {
        return res.status(400).send('Error: Datos incompletos ');
    }

    // 3. Preparar el objeto final
    const dataToSend = {
        timestamp: Date.now(),
        humidity: parseFloat(humidity),
        temperature: parseFloat(temperature),
        gas: parseInt(gas)
    };
    
    // 4. Coordinación: Llama al Modelo para distribuir los datos (Salida)
    socketModel.emitSensorUpdate(dataToSend); 
    
    console.log(`[CONTROLADOR] HTTP POST OK. Datos procesados.`);

    // 5. Respuesta al ESP32
    res.status(200).send('Datos recibidos y transmitidos.');
};