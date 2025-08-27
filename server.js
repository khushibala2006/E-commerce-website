const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const port = process.env.PORT||3000;
const productRouter =require('./routes/products');

app.use((req, res, next) => {
    console.log("Raw incoming request:", req.method, req.url, req.headers['content-type']);
    next();
});

app.use(cors());
app.use(express.json());
app.use('/api',productRouter);
app.use('/api', require('./routes/auth'));



const mongoourl = process.env.MONGO_URI;
mongoose.connect(mongoourl)
.then(()=>console.log(`mongodb is connected`))
.catch(err=>console.log(`mongodb is not connected`,err))

app.listen(port,()=>{
    console.log(`server running at http://localhost:${port}`);
})




