/* express import */
import express from 'express';
/* cors import */
import cors from 'cors';
/* dotenv import */
import dotenv from 'dotenv';

/* dotenv config */
dotenv.config();

/* app instance */
const app = express();

/* middlewares */
app.use(cors());
app.use(express.json());

/* base import */
import data from './data.js';

/* routes */
app.get('/', (req, res) => {
    res.send('Hello, World!');
    res.status(200);
});

app.get('/msg', (req, res) => {
    const msg = { message: 'Json message explample' }
    res.send(msg);
});

/* outras rotas */
app.get('/clientes', (req, res)=>{
    const clientes = data()
    res.status(200).json(clientes)
})

app.get('/cliente/:cpf', (req,res)=>{
    const clientes = data()
    let cpf = req.params.cpf;
    for (const cliente of clientes){
        if(cpf === cliente.cpf){
            res.status(200).json(cliente)
        }
    }
    res.status(404).json({message: 'Cliente não encontrado'})
})



/* server listening */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}/`);
});