import { response } from 'express';
import Evento from '../models/Evento.js';


export const getEvents = async (req, res = response) => { 
    
    const eventos = await Evento.find().populate('user','nombre');

    
    res.json({
        ok: true,
        eventos
    })
}

export const crearEvento = async (req, resp = response) => {
    
    console.log(req.body);
    const evento = new Evento(req.body);
    try {
        evento.user = req.uid;
     const eventoGuardado = await evento.save();
        resp.json({
            ok: true,
            eventoGuardado
        })
        
    } catch (error) {
        console.log(error)
        resp.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        })
    }
    
    
}

export const actualizarEvento = async (req, resp=response) => {
    
    const eventoId = req.params.id;
    const uid = req.uid;
    
    try {
        const evento = await Evento.findById(eventoId);
        if (!evento) {
            return resp.status(404).json({
                ok: false,
                msg: 'Evento no existe por ese id'
            });
        }

        if (evento.user.toString() !== uid) {
            return resp.status(401).json({
                ok: false,
                msg: 'No tiene privilegio de editar este evento'
            });
        }
        
        const nuevoEvento = {
            ...req.body,
            user: uid
        }

        const eventoActualizado = await Evento.findByIdAndUpdate(eventoId, nuevoEvento, { new: true });

        resp.json({
        ok: true,
        msg: 'actualizarEvento',
        evento: eventoActualizado
    })


    } catch (error) {
        console.log(error)
        resp.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        })
    }

    
}

export const eliminarEvento = async (req, resp = response) => {
     const eventoId = req.params.id;
    const uid = req.uid;
    
    try {
        const evento = await Evento.findById(eventoId);
        if (!evento) {
            return resp.status(404).json({
                ok: false,
                msg: 'Evento no existe por ese id'
            });
        }

        if (evento.user.toString() !== uid) {
            return resp.status(401).json({
                ok: false,
                msg: 'No tiene privilegio de editar este evento'
            });
        }
        
        const nuevoEvento = {
            ...req.body,
            user: uid
        }

        await Evento.findByIdAndDelete(eventoId);

        resp.json({
        ok: true,
    })


    } catch (error) {
        console.log(error)
        resp.status(500).json({
            ok: false,
            msg: 'Hable con el administrador'
        })
    }
}