import { configDotenv } from 'dotenv';
import mongoose from 'mongoose';

configDotenv();

export const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.DB_CONNECTION)
        console.log('Base de datos online');
    } catch (error) {
        console.log(error)
        throw new Error('Error a la hora de iniciar la base de datos');
    }
}