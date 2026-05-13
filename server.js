const express = require('express');
const path = require('path');
const app = express();

const PORT =3000;

app.use(express.static('public'));
app.get('/datos', (req, res)=>{
    res.json({
        nombre:'Si',
        carrera: 'Carruera',
    })
})
app.listen(PORT, ()=>{
    console.log('ola espress http://localhost:'+PORT);
})