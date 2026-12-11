import mongoose from "mongoose";
const { Schema } = mongoose;


const conatctSchema = new Schema({
  fullName : String,
  email: {
    type : String,
    unique : true
  },
  phone_number : String,
  address : String,
  company: String,
  category: String

});


const usercontact = mongoose.model("contacts", conatctSchema);


export default usercontact;