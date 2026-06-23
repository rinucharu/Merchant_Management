require("dotenv").config();
const express = require("express");
const cors = require("cors");
const dns=require('dns')

dns.setServers(["1.1.1.1","8.8.8.8"])

// db config
require("./config/dbConfig");


const authRoutes=require('./routes/authRoutes')
const categoryRoutes=require('./routes/categoryRoutes')
const merchantRoutes=require('./routes/merchantRoutes')
const server = express();

server.use(cors());

server.use(express.json());


server.use('/api/auth',authRoutes)
server.use('/api',categoryRoutes)
server.use('/api',merchantRoutes)

const PORT = 3000 || process.env.PORT;

server.listen(PORT, () => {
  console.log("Server is running on", PORT);
});

