import {Router} from 'express';

//importamos la logica del controllador
import { pedidos, crearpedidos, actualizarpedidos, eliminarpedidos } from '../controllers/pedidos.js';

const router = Router();

//definir las rutas para los usuarios
router.get('/',pedidos);
router.post('/crear',crearpedidos);
router.put('/actualizar/:id',actualizarpedidos);
router.delete('/eliminar/:id',eliminarpedidos);

export default router;