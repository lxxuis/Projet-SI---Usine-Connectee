const ModbusRTU = require("modbus-serial");

const client = new ModbusRTU();

async function connectPLC() {

    try {

        await client.connectTCP(
            "192.168.0.1",
            { port: 502 }
        );

        client.setID(1);

        console.log(
            "✅ Automate connecté"
        );

    } catch(error) {

        console.error(
            "❌ Erreur connexion automate",
            error
        );
    }
}

async function readRegister(address) {

    try {

        const data =
        await client.readHoldingRegisters(
            address,
            1
        );

        return data.data[0];

    } catch(error) {

        console.error(error);

        return null;
    }
}

module.exports = {
    client,
    connectPLC,
    readRegister
};

