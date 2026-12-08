const pool = require('./db');

async function testConnexion() {

    let conn;

    try {

        conn = await pool.getConnection();

        console.log("✅ Connexion MariaDB réussie");

        const rows = await conn.query(
            "SELECT DATABASE() as db"
        );

        console.log(rows);

    } catch(err){

        console.error(err);

    } finally {

        if(conn) conn.release();
    }
}

testConnexion();