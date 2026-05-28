import {Router} from 'express';

//importamos la logica del controllador
import { usuarios, crearUsuarios, actualizarUsuarios, eliminarUsuarios } from '../controllers/User.js';

const router = Router();

//definir las rutas para los usuarios
router.get('/',usuarios);
router.post('/crear',crearUsuarios);
router.put('/actualizar/:id',actualizarUsuarios);
router.delete('/eliminar/:id',eliminarUsuarios);

export default router;