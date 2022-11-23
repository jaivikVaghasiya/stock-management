import mongoose from "mongoose";
/**
 * Connecting with dataBase
 */
const ConnectToDataBase =  () => {
  try {
     mongoose.connect("mongodb+srv://maulik:1234@cluster0.kuwxkaq.mongodb.net/stockManagement");
    console.log("Connected Successfully");
  } catch (error) {
    console.log("Connection failed")
  }
};
export default ConnectToDataBase;

