/*
//Configuracion del Modulo de Rutas, para estructurar las rutas en modulos
import express from 'express';
const router = express.Router(); //express.router() crea un nuevo enrutador de Express, que es un objeto que se puede usar para manejar rutas específicas. Esto permite organizar las rutas en módulos separados, lo que mejora la mantenibilidad y la claridad del código.

// Obtener todos los usuarios = GET(leer)
router.get('/', (req, res) => {
    res.send('Aquí está la lista de todos los usuarios');
});


// Obtener un usuario específico por ID = GET(leer)
router.get('/:id', (req, res) => {
    const { id } = req.params; //params es un objeto que contiene los parámetros de la ruta, en este caso el ID del usuario
    res.send(`Aquí está la información del usuario con ID: ${id}`);
});


// Crear un nuevo usuario = POST(crear)
router.post('/', (req, res) => {
    const nuevoUsuario = req.body;//body es un objeto que contiene los datos enviados en el cuerpo de la solicitud, en este caso los datos del nuevo usuario
    res.send(`Nuevo usuario creado con los datos: ${JSON.stringify(nuevoUsuario)}`);
});


// Actualizar un usuario por ID = PUT(actualizar)
router.put('/:id', (req, res) => {
    const { id } = req.params; 
    const datosActualizados = req.body;
    res.send(` Usuario con ID: ${id} ha sido actualizado con los datos: 
    ${JSON.stringify(datosActualizados)}`);// JSON.stringify() convierte un objeto JavaScript en una cadena JSON, lo que facilita la visualización de los datos en la respuesta.
});


// Eliminar un usuario por ID = DELETE(eliminar)
router.delete('/:id', (req, res) => {
    const { id } = req.params; 
    res.send(`Usuario con ID: ${id} ha sido eliminado`);
});


export default router; */
