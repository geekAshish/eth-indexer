import express from "express"
import { HDNodeWallet } from "ethers6";
import { mnemonicToSeedSync } from 'bip39'
import { MNEMONICS } from "./config.js";
import { Client } from "pg";

const client = new Client("postgres://postgres:password@localhost:5432/db_name")
client.connect();

const app = express()
const PORT = 3030;
const seed = mnemonicToSeedSync(MNEMONICS)

app.use(express.json())

app.post("/signup", async (req, res) => {
    const {username, password} = req.body;

    // or you can put default "" from query
    const { rows } = await client.query(`INSERT INTO users (username, password, depositeAddress, privateKey, balance) VALUES ($1, $2, $3, $4, $5)`, [username, password, "", "", 0]);

    const user_id = rows?.[0]?.id;

    const hdNode = HDNodeWallet.fromSeed(seed);
    const child = hdNode.derivePath(`m/44'/60'/${user_id}/'0`)

    await client.query(`UPDATE users SET depositeAddress=$1, privateKey=$2 WHERE id=$3`, [child.address, child.privateKey, user_id]); 

    res.json({
        user_id
    })
})

app.get("/deposite_address/:user_id", (req, res) => {

})




app.listen(PORT, () => {
    console.log(`server is running on port : ${PORT}`);  
})
