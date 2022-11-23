import mongoose from "mongoose";
var Schema = mongoose.Schema;
//Defining Schema
const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
 
    mobile:{
      type: String,
      required: true,
      trim: true
    },
    email:{
      type: String,
      required: true,
      trim: true
    },
    password:{
      type: String,
      required: true
    },
   
  },
  {
    timestamps: true,
    versionKey: false,
  }
);
const userModel = mongoose.model("user", userSchema);
export default userModel;