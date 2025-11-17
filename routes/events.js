import { Router } from "express";
import { validarJWT } from "../middlewares/validar-jwt.js";
import { actualizarEvento, crearEvento, eliminarEvento, getEvents } from "../controllers/events.js";
import { check } from "express-validator";
import { validarCapmos } from "../middlewares/validar-campos.js";
import { isDate } from "../helpers/isDate.js";

// Obtener eventos, todas tienen que pasar por la  validacion del jwt
const router = Router();

router.use(validarJWT);

router.get('/', getEvents);

router.post('/', [
    check('title', 'El titulo es obligatorio').not().isEmpty(),
    check('start', 'Fecha de inicio es obligatoria').custom(isDate),
    check('end', 'Fecha de finalizacion es obligatoria').custom(isDate),
    validarCapmos
] ,crearEvento);

router.put('/:id', actualizarEvento);

router.delete('/:id', eliminarEvento);

export default router;