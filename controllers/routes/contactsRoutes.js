import express from "express"
import { CreateContact, DeleteContact, GetContact, UpdateContact } from "../contactsContoller.js"


const router = express.Router()


//create operation (took data from client/frontend and created a new table in the database).
router.post("/create",CreateContact)

//get operation (fetching all the data from the database and sending it to the client/frontend).
 router.get("/find", GetContact )


 //put operation (updating the data in the database and sending it to the client/frontend).
 router.put("/update/:id", UpdateContact)

//delete operation (deleting a Contact from the database and sending a confirmation to the client/frontend).
router.delete("/delete/:id",DeleteContact)

export default router