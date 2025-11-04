console.log('Iniciando servidor con Express...');

const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('¡Hola Mundo desde Express!');
});

app.get('/ping', (req, res) => {
  res.status(200).json({ message: 'pong' });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  
});
