const conexion = require('./db');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Libreria funcionando');
});

app.get('/productos', (req, res) => {

  conexion.query(
    'SELECT * FROM productos',
    (err, results) => {

      if(err){
        return res.status(500).json(err);
      }

      res.json(results);
    }
  );

});

app.listen(3000, () => {
    console.log('Servidor iniciado en puerto 3000');
});