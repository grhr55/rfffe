const express = require('express');
const mongoose = require('mongoose');
const app = express()
const cors = require('cors');
const dotenv = require ('dotenv');



app.use(cors());
app.use(express.json());
dotenv.config();


mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('успешно подключ');
    })
    .catch(err => {
        console.log('Ошибка подключения к MongoDB:', err);
    });

const Liceschema = new mongoose.Schema({   
 
    colliuk: { type: Number, required: true },
    cobuze: { type: Number, required: true },
    ip: { type: String, required: true },
    coments: { type: String, required: true },
    
    
  
},{ timestamps: true });

const Lices = mongoose.model('Licess', Liceschema);




app.get('/lice', async (req, res) => {
  try{
    const lincer = await Lices.find()
    req.status(200).json(lincer)
  }catch(error){
    res.status(400).json({message: "Ошибка сервера"})
  }
  
});

app.post('/ip', async (req , res)  => {
   

    try{ 
        const ip = req.ip || req.headers["x-forwarded-for"] || "unknown";

        const {colliuk ,cobuze ,coments} = req.body
        const newlice = new Lices ({colliuk ,cobuze, ip ,coments })
        await newlice.save()
        req.status(200).json({message:'Норм'})
    }catch(error){
        res.status(400).json({message:'Ошибка'})
    }

});







module.exports = app;
