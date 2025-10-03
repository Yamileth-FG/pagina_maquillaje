const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config(); // Para usar variables de entorno

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public')); // Sirve tu carpeta public

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB conectado'))
.catch(err => console.error('❌ Error MongoDB:', err));

// Schema y modelo
const purchaseSchema = new mongoose.Schema({
    name: String,
    email: String,
    items: [{ name: String, price: Number }],
    total: Number,
    date: { type: Date, default: Date.now }
});
const Purchase = mongoose.model('Purchase', purchaseSchema);

// Endpoint
app.post('/purchase', async (req, res) => {
    try {
        const purchase = new Purchase(req.body);
        await purchase.save();
        res.status(200).json({ message: 'Compra guardada' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});