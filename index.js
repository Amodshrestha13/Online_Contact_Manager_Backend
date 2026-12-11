// accessing mongo db using mongoose.
import mongoose from "mongoose"

import express from "express"
import dotenv from "dotenv"
import cors from "cors"
///
import dns from "node:dns"
import contactRoutes from "./controllers/routes/contactsRoutes.js"


///
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config()

const app = express()
app.use(express.json())
app.use(cors())
app.use("/contacts", contactRoutes)

///






const connectDB = async()=> {
 try {
   console.log("connecting to database ......");

   const res = await mongoose.connect(
     process.env.MONGO_URI
   );

   console.log('database connected successfully');
 }
 catch(err) {
   console.log("Database connection failed",err);
 }
}



connectDB()









app.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`)
})