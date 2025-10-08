const express = require('express');
const { MongoClient } = require('mongodb');
const path = require('path');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Configurar conexión MongoDB
const uri = 'mongodb+srv://angaritacamila05:ypk1VIQpjfTVt17d@covid.m0nqwd1.mongodb.net/?retryWrites=true&w=majority&appName=covid';
const client = new MongoClient(uri);
let collection;

async function conectarDB() {
  try {
    await client.connect();
    const db = client.db('autotest_covid');
    collection = db.collection('resultados');
    console.log('✅ Conectado a MongoDB');
  } catch (err) {
    console.error('❌ Error al conectar MongoDB:', err);
  }
}
conectarDB();

// Endpoint para guardar resultado
app.post('/guardar', async (req, res) => {
  try {
    const { id, diagnostico } = req.body;
    await collection.insertOne({ id, diagnostico, fecha: new Date() });
    res.json({ message: 'Resultado guardado correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al guardar resultado' });
  }
});

// Iniciar servidor
app.listen(PORT, () => console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`));
