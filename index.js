import express from 'express';
import { configDotenv } from 'dotenv';
import authRoutes from './routes/auth.js';
import eventRoutes from './routes/events.js'
import { dbConnection } from './database/config.js';
import cors from 'cors';
//Crear el servidor de express
export const app = express();

//base de datos
dbConnection();
//Configurar dotenv
configDotenv();
// console.log(process.env);

app.use(cors())

//lectura y parseo del body
app.use(express.json())

//Directorio público (se muestra primero)
app.use(express.static('public'))

//Rutas
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);

//Escuchar peticiones
//process.env es un objeto que contiene las variables de entorno
app.listen(process.env, () => {
    console.log(`Servidor corriendo en el puerto ${process.env.PORT}`);
})