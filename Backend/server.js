const express = require('express');
const cors = require('cors');
const pool = require('./db');

const {
    connectPLC,
    readRegister
} = require('./modbusClient');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

connectPLC();
app.get('/temperature', async (req,res) => {

    const valeur =
    await readRegister(0);

    res.json({

        variable:
        "Temperature",

        valeur:
        valeur

    });

});

app.use(cors());
app.use(express.json());

/* Middlewares */

app.use(cors());
app.use(express.json());

/* Route de test */

app.get('/', (req, res) => {
    res.json({
        message: "Backend TAG Tracker opérationnel"
    });
});

/* =======================
   AUTOMATES
======================= */

/* Liste des automates */
app.post('/login', async (req, res) => {

    const { email, password } = req.body;

    let conn;

    try {

        conn = await pool.getConnection();

        const rows = await conn.query(
            `
            SELECT *
            FROM operator
            WHERE user_adress = ?
            AND password = ?
            `,
            [email, password]
        );

        if (rows.length > 0) {

            res.json({
                success: true
            });

        } else {

            res.status(401).json({
                success: false,
                message: "Identifiants incorrects"
            });

        }

    } catch(err){

        console.error(err);

        res.status(500).json({
            success: false
        });

    } finally {

        if(conn) conn.release();
    }
});

app.get('/automates', async (req, res) => {

    let conn;

    try {

        conn = await pool.getConnection();

        const rows = await conn.query(
            "SELECT * FROM automates"
        );

        res.json(rows);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            erreur: err.message
        });

    } finally {

        if (conn) conn.release();
    }
});

/* Ajouter un automate */

app.post('/automates', async (req, res) => {

    const {
        nom,
        adresse_ip,
        port,
        protocole
    } = req.body;

    let conn;

    try {

        conn = await pool.getConnection();

        await conn.query(
            `
            INSERT INTO automates
            (nom, adresse_ip, port, protocole)

            VALUES
            (?, ?, ?, ?)
            `,
            [
                nom,
                adresse_ip,
                port,
                protocole
            ]
        );

        res.status(201).json({
            message: "Automate ajouté"
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            erreur: err.message
        });

    } finally {

        if(conn) conn.release();
    }
});

/* =======================
   VARIABLES
======================= */

/* Toutes les variables */

app.get('/variables', async (req, res) => {

    let conn;

    try {

        conn = await pool.getConnection();

        const rows = await conn.query(
            `
            SELECT
                v.id,
                v.nom_variable,
                v.adresse_modbus,
                v.type_variable,
                a.nom AS automate

            FROM variables_surveillees v

            LEFT JOIN automates a
            ON v.automate_id = a.id
            `
        );

        res.json(rows);

    } catch(err){

        console.error(err);

        res.status(500).json({
            erreur: err.message
        });

    } finally {

        if(conn) conn.release();
    }
});

/* Ajouter variable */

app.post('/variables', async (req, res) => {

    const {

        automate_id,
        nom_variable,
        adresse_modbus,
        type_variable

    } = req.body;

    let conn;

    try {

        conn = await pool.getConnection();

        await conn.query(
            `
            INSERT INTO variables_surveillees

            (
                automate_id,
                nom_variable,
                adresse_modbus,
                type_variable
            )

            VALUES
            (?, ?, ?, ?)
            `,
            [
                automate_id,
                nom_variable,
                adresse_modbus,
                type_variable
            ]
        );

        res.status(201).json({
            message: "Variable ajoutée"
        });

    } catch(err){

        console.error(err);

        res.status(500).json({
            erreur: err.message
        });

    } finally {

        if(conn) conn.release();
    }
});

/* =======================
   VALEURS DES VARIABLES
======================= */

/* Historique */

app.get('/valeurs', async (req,res) => {

    let conn;

    try {

        conn = await pool.getConnection();

        const rows = await conn.query(
            `
            SELECT *
            FROM valeurs_variables
            ORDER BY date_mesure DESC
            `
        );

        res.json(rows);

    } catch(err){

        console.error(err);

        res.status(500).json({
            erreur: err.message
        });

    } finally {

        if(conn) conn.release();
    }
});

/* Ajouter une nouvelle mesure */

app.post('/valeurs', async (req,res) => {

    const {
        variable_id,
        valeur
    } = req.body;

    let conn;

    try {

        conn = await pool.getConnection();

        await conn.query(
            `
            INSERT INTO valeurs_variables
            (
                variable_id,
                valeur
            )

            VALUES
            (?, ?)
            `,
            [
                variable_id,
                valeur
            ]
        );

        res.status(201).json({
            message: "Valeur enregistrée"
        });

    } catch(err){

        console.error(err);

        res.status(500).json({
            erreur: err.message
        });

    } finally {

        if(conn) conn.release();
    }
});

/* =======================
   LANCEMENT SERVEUR
======================= */

app.listen(PORT, () => {

    console.log(
        `Serveur TAG Tracker démarré sur le port ${PORT}`
    );
});
