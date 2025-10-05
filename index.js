import express from 'express';
import cors from 'cors'

import dotenv from "dotenv";
dotenv.config();

const accessToken = process.env.MP_ACCESS_TOKEN;

// SDK de Mercado Pago
import { MercadoPagoConfig, Preference } from 'mercadopago';

const client = new MercadoPagoConfig({
  accessToken: accessToken
});


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req,res) => {
  res.send('Servidor funcionando');
});

app.post('/create_preference', async (req, res) => {
  try {
    const items = req.body.items.map(item => ({
      title: item.title,
      quantity: Number(item.quantity),
      unit_price: Number(item.unit_price),
      currency_id: 'ARS'
    }));

    const body = {
      items,
      back_urls: {
        success: 'https://mp-tester-eume.onrender.com/success',
        failure: 'https://mp-tester-eume.onrender.com/error',
        pending: 'https://mp-tester-eume.onrender.com/',
      },
      auto_return: 'approved',
    };

    const preference = new Preference(client);
    const result = await preference.create({ body });
    res.json({ id: result.id });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Error creando preferencia' });
  }
});


app.listen(PORT, () => {
  console.log(`El servidor esta corriendo en el puerto ${PORT}`)
})