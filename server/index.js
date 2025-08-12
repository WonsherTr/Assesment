import express from "express";
import { pool } from "../connection.js";

const app = express();

app.use(express.json());

app.get("/", async (request, response) =>{
    console.log("Sistema iniciado");
    response.send("Servidor online")
});

//consulta get que obtiene los animales, sus cuidadores y el habitat al que pertenecen
app.get("/animales", async (request, response) =>{
    try {
        const query = 
        `SELECT 
        animales.nombre AS Animal,
        animales.especie AS Especie,
        animales.sexo AS Genero,
        animales.dieta AS Dieta,
        COALESCE(CONCAT(cuidadores.nombre, " ", cuidadores.apellido), "Sin cuidador") AS Cuidador,
        COALESCE (habitats.nombre, "Sin Habitat") AS Habitat,
        COALESCE (habitats.zona, "Sin Zona") AS Zona
        FROM animales
        LEFT JOIN cuidadores ON cuidadores.id = animales.id_cuidador
        LEFT JOIN habitats ON habitats.id = animales.id_habitat`;
        //se hace una consulta a la base de datos
        const [rows] = await pool.query(query);
        return response.json(rows);
    }catch(error){
        console.error("Error al obtener los animales: ", error.message)
        response.status(500).json({
            status: 'error',
            endpoint: req.originalUrl,
            method: req.method,
            message: error.message
        });
    }
});

//consulta get que obtiene un animal mediante su id
app.get("/animales/:id", async (request, response) => {
    try {
        const { id } = request.params

        const [rows] = await pool.query(
        `SELECT 
        animales.nombre AS Animal,
        animales.especie AS Especie,
        animales.sexo AS Genero,
        animales.dieta AS Dieta,
        COALESCE(CONCAT(cuidadores.nombre, " ", cuidadores.apellido), "Sin cuidador") AS Cuidador,
        COALESCE (habitats.nombre, "Sin Habitat") AS Habitat,
        COALESCE (habitats.zona, "Sin Zona") AS Zona
        FROM animales
        LEFT JOIN cuidadores ON cuidadores.id = animales.id_cuidador
        LEFT JOIN habitats ON habitats.id = animales.id_habitat
        WHERE animales.id = ?
        `, [id]);

        response.json(rows[0]);
    }catch(error){
        console.error("Error al encontrar al animal: ", error.message)
        response.status(500).json({
            status: 'error',
            endpoint: request.originalUrl,
            method: request.method,
            message: error.message
        });
    }
});

//metodo post que se encarga de hacer la insercion de los datos a la base de datos
app.post("/animales", async (request, response) => {
    try {
        const {
            id_habitat,
            id_cuidador,
            nombre,
            especie,
            sexo,
            dieta,
            fecha_nacimiento,
            fecha_ingreso
        } = request.body;
        
        const values = [
            id_habitat || null,
            id_cuidador || null,
            nombre,
            especie,
            sexo,
            dieta,
            fecha_nacimiento,
            fecha_ingreso
        ];

        const query = `
        INSERT INTO animales 
        (id_habitat,id_cuidador,nombre,especie,sexo,dieta,fecha_nacimiento,fecha_ingreso)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
        
        await pool.query(query, values);
        response.status(201).json({
            message: "Datos del animal insertados exitosamente"
        });
    }catch(error){
        console.error("Error al insertar los datos del animal: ", error.message)
        response.status(500).json({
            status: 'error',
            endpoint: request.originalUrl,
            method: request.method,
            message: error.message
        });
    }
});

//consulta put que se encarga de actualizar la informacion o datos de un animal
app.put('/animales/:id', async (request, response) => {
    try {
        const { id } = request.params;
        
        const {
            id_habitat,
            id_cuidador,
            nombre,
            especie,
            sexo,
            dieta,
            fecha_nacimiento,
            fecha_ingreso
        } = request.body;
        
        const values = [
            id_habitat || null,
            id_cuidador || null,
            nombre,
            especie,
            sexo,
            dieta,
            fecha_nacimiento,
            fecha_ingreso,
            id
        ];
        
        const query = `
        UPDATE animales SET 
            id_habitat = ?,
            id_cuidador = ?,
            nombre = ?,
            especie = ?,
            sexo = ?,
            dieta = ?,
            fecha_nacimiento = ?,
            fecha_ingreso = ?
        WHERE id = ?`;
        
        const [result] = await pool.query(query, values);
        
        if(result.affectedRows != 0){
            return response.json({ mensaje: "Informacion del animal actualizada" })
        };
    }catch(error){
        console.error("Error al actualizar la informacion: ", error.message);
        response.status(500).json({
            status: 'error',
            endpoint: request.originalUrl,
            method: request.method,
            message: error.message
        });
    }
});

//consulta detele que se encarga de eliminar el registro de un animal mediante su id
app.delete('/animales/:id', async (request, response) => {
    try {
        const { id } = request.params;
        const values = [id];
        
        const query = `DELETE FROM animales WHERE id = ?`;
        
        const [result] = await pool.query(query, values);
        
        if(result.affectedRows != 0){
            return response.json({ mensaje: "Animal eliminado" })
        };
    }catch(error){
        response.status(500).json({
            status: 'error',
            endpoint: request.originalUrl,
            method: request.method,
            message: error.message
        });
    };
});



app.listen(3000, () => {
    console.log("Corriendo Servidor🔌 en http://localhost:3000")
});