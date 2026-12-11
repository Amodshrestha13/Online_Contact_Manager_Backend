import Contact from "./model/Contacts.js"

export const CreateContact =  async(req,res)=>{
    console.log(req.body)
    const abc =await Contact.create(req.body)
    console.log(abc)
    res.json({
        message:"Contact created successfully",
        data:abc
    })

}

export const GetContact = async(req,res)=>{
    const abc = await Contact.find({})
    res.json({  
      message:"all Contacts fetched successfully",
      data:abc
    })
 } 

 export const UpdateContact = async(req,res)=>{
  const updatedContact = await Contact.findByIdAndUpdate(req.params.id,req.body,{new:true})
  res.json({
      message : "Contact updated successfully",
      data : updatedContact
  })
}

export const DeleteContact = async(req,res)=>{
    const deletedContact = await Contact.findByIdAndDelete(req.params.id)
    res.json({
        message : "Contact deleted successfully",
        
    })
}
