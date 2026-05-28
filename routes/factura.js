import {Router} from 'express';

//importamos la logica del controllador
import { factura, crearfactura, actualizarfactura, eliminarfactura } from '../controllers/factura.js';

const router = Router();

//definir las rutas para las facturas
router.get('/',factura);
router.post('/crear',crearfactura);
router.put('/actualizar/:id',actualizarfactura);
router.delete('/eliminar/:id',eliminarfactura);

export default router;