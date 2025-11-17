import { response } from 'express';
import jwt from 'jsonwebtoken';

export const validarJWT = (req, resp = response, next) => {
    //x-token header
    const token = req.header('x-token')
    console.log(token);

    if (!token) { 
        return resp.status(401).json({
            ok: false,
            msg: 'No hay token en la peticion'
        })
    }

    try {
        const {uid, name} = jwt.verify(
            token,
            process.env.SECRET_JWT_SEED
        )

        //console.log(payload)
        req.uid = uid;
        req.name = name;

    } catch (error) {
        return resp.status(401).json({
            ok: false,
            msg: 'Token no valido'
        })
    }

    next();
}