//Controlador para superheroes 

import { obtenerSuperheroePorId, obtenerTodosLosSuperheroes, buscarSuperheroesPorAtributo, obtenerSuperheroesMayoresDe30, crearSuperheroService, actualizarPorIdService, borrarPorIdService, borrarPorNombreService } from '../services/superheroesService.mjs';
import { renderizarSuperheroe, renderizarListaSuperheroes } from '../views/responseView.mjs';

export async function obtenerSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperheroePorId(id);
        if (!superheroe) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }

        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send({
            mensaje: 'Error al obtener el superhéroe',
            error: error.message
        });
    }
}

export async function obtenerTodosLosSuperheroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperheroes();

        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener los superhéroes',
            error: error.message});
    }
}

export async function buscarSuperheroesPorAtributoController(req, res) {
    try {
        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo, valor);

        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superhéroes con ese atributo' });
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al buscar los superhéroes',
            error: error.message});
    }
}

export async function obtenerSuperheroesMayoresDe30Controller(req, res) {
    try {
        const superheroes = await obtenerSuperheroesMayoresDe30();

        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superhéroes mayores de 30 años' });
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send(
            { mensaje: 'Error al obtener superhéroes mayores de 30', error: error.message });
    }
} 

//---------------TP1----------------


export async function crearSuperHeroController(req, res) {
    try {
        console.log("Enviado de Postman", req.body);
        const superheroe = await crearSuperheroService(req.body);
        console.log("Paso el servicio", superheroe);
        res.status(201).json(renderizarSuperheroe(superheroe));
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al crear el superhéroe', error: error.message });
    }
}

export async function actualizarPorIdController(req, res) {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        const superheroe = await actualizarPorIdService(id, datosActualizados);

        if (!superheroe) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }

        res.status(200).json(renderizarSuperheroe(superheroe));
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al actualizar el superhéroe', error: error.message });
    }
}

export async function borrarPorIdController(req, res) {

    const { id } = req.params;
    const superheroe = await borrarPorIdService(id);
    res.send(`Usuario con ID: ${id} ha sido eliminado`);
}

export async function borrarPorNombreController(req, res) {
    
        const { nombre } = req.params;
        const superheroe = await borrarPorNombreService(nombre);
        res.send(`Usuario con nombre: ${nombre} ha sido eliminado`);
}

/*
 La capa de controladores gestiona las solicitudes del cliente y llama a la capa de 
servicios para realizar las operaciones necesarias. Al usar funciones específicas para cada endpoint, el 
controlador actúa como intermediario, facilitando la separación de responsabilidades y mejorando la 
organización del código. 
*/
