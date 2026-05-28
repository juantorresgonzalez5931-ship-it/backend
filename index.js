//importar toda la funcionalidad express
import express from 'express';
import dotenv from 'dotenv';
import { conectaDB,supabase } from './db/db.js';
import userRoutes from './routes/User.js';
import pedidosRouter from './routes/pedidos.js';
import facturaRouter from './routes/factura.js';

dotenv.config(); //CARGAR LAS VARIABLES DE ENTORNNO DESDE EL ARCHIVO .ENV

conectaDB(); //ESTBLECER LA CONEXION A LA BASE DE DATOS 

//crear la aplicacion express
const app = express();

//leer el json de las peticiones
app.use(express.json());

//crear la primera ruta
app.get('/',(req,res)=>{
    res.json({
        Mensaje: "Bienvenido a mi clase de express",
        Estado: "En linea",
        version: "1.0.0"
    });
});

//rutas de usuarios
app.use('/usuarios',userRoutes);

//rutas de pedidos
app.use('/pedidos', pedidosRouter);

//rutas de facturas
app.use('/factura', facturaRouter);


//definimos el puerto
const PORT = 3000;

//poner a escuchar el servidor
app.listen(PORT,()=>{
    console.log(`Servidor escuchando el puerto ${PORT}`);
    console.log(`http://localhost:${PORT}`);

});