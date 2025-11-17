import express from "express"
//import { validationResult } from "express-validator";
import Usuario from "../models/Usuario.js";
import bcrypt from 'bcryptjs';
import { generarJWT } from "../helpers/jwt.js";

export const crearUsuario = async (req, response) => {
    console.log(req.body);
    const { email, password } = req.body;
    

    //Todo : Manejo de errores
    // const errors = validationResult(req);
    // if (!errors.isEmpty()) {
    //     return response.status(400).json({
    //         ok: false,
    //         errors: errors.mapped()
    //     })
    // }
    // console.log(errors)
    try {

        let usuario = await Usuario.findOne({ email })
        console.log(usuario)

        if (usuario) {
            return response.status(400).json({
                ok: false,
                msg: 'El usuario ya existe con ese correo'
            })
        }

        usuario = new Usuario(req.body)

        //Encriptar contraseña
        //Generar salt: número de vueltas para encriptar
        const salt = bcrypt.genSaltSync(10);
        usuario.password = bcrypt.hashSync(password, salt)
        await usuario.save();
        
        const token = await generarJWT(usuario.id, usuario.nombre);

        response.status(201).json({
        ok: true,
        uid: usuario.id,
        nombre: usuario.nombre,
        token
    })
    } catch (error) {
        console.log(error)
        response.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        })
    }
    
}

export const loginUsuario = async (request, response = express.response) => {
    const {email, password } = request.body;
    
    try {
        const usuario = await Usuario.findOne({ email })
        console.log(usuario)

        if (!usuario) {
            return response.status(400).json({
                ok: false,
                msg: 'El usuario no existe con ese correo'
            })
        }
        //Confirmar los passwords
        const validPassword = bcrypt.compareSync(password, usuario.password);
        if (!validPassword) { 
            return response.status(400).json({
                ok: false,
                msg: 'Password incorrecto'
            })

        }

        //Todo: Generar JWT

        const token = await generarJWT(usuario.id, usuario.nombre);
        
        response.json({
            ok: true,
            uid: usuario.id,
            nombre: usuario.nombre,
            token
        })
        
    } catch (error) {
        console.log(error)
        response.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        })
    }

    
}

export const revalidarToken = async (request, response = express.response) => {
    
    const uid = request.uid;
    const name = request.name;

    const token = await generarJWT( uid, name );

    response.json({
        ok: true,
        token
    })
}