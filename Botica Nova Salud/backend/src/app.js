const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/productos', require('./routes/productoRoutes'));

app.listen(3000, () => {
  console.log('Servidor backend corriendo en puerto 3000');
});

app.use('/api/ventas', require('./routes/ventaRoutes'));