import { Router } from "express";
import { crearUsuario, loginUsuario, revalidarToken } from "../controllers/auth.js";
import { check } from "express-validator";
import { validarCapmos } from "../middlewares/validar-campos.js";
import { validarJWT } from "../middlewares/validar-jwt.js";
const router = Router();

//Rutas de usuarios host + /api/auth
router.get('/', (request, response) => {
    response.json({
        ok: true,
        msg: 'okey en la respuesta'
    })
})

router.post('/new',
    //midelware de validacion
    [
        check('nombre', 'El nombre es obligatorio').notEmpty(),
        check('email', 'El email es obligatorio').isEmail(),
        check('password', 'El password debe de ser de 6 caracteres minimo').isLength({ min: 6 }),
        //validarCapmos es el middleware personalizado
        validarCapmos
    ],
    crearUsuario
)


router.post('/', [
    check('email', 'El email es obligatorio').isEmail(),
    check('password', 'El password debe de ser de 6 caracteres minimo').isLength({ min: 6 }),
    validarCapmos
] ,loginUsuario)


router.get('/renew', validarJWT ,revalidarToken)


export default router;