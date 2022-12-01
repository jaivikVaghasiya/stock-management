import userModel from "../model/user.js";
import { generateToken } from "../helper/index.js";

export const getUser = async (req, res) => {
  try {
    const data = await userModel.find();
    res.status(200).send({
      success: true,
      massage: data,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ success: false, message: error.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;
    if (!name || !email || !mobile || !password)
    return res.send({ message: "Something Went Wrong" });
    const checkUser = await userModel.find({ $or: [{ email }, { mobile }] });
    if (checkUser.length != 0) {
    return res.send({ massage: "User Already Exist" });
    }
    const data = await userModel.create({
      name,
      email,
      mobile,
      password,
    });
    if (!data) throw new Error({ massage: "Please Provide Right Data" });

    res.send({ success: true, message: "User Created Successfully" });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, mobile, password } = req.body;
    if ((!email && !mobile) || !password)
      throw new Error({ massage: "Something Went Wrong" });
    const data = await userModel.findOne({ $or: [{ email }, { mobile }] });
    if (!data) throw new Error({ massage: "User Not Found" });
    if (data && data.password == password) {
      const accessToken = generateToken(data._id, process.env.EXPIRE_TOKEN);
      const userData = {
        id: data._id,
        firstName: data.firstName,
        token: accessToken,
      };
      return res.send({
        success: true,
        message: "Login Successfully",
        data: userData,
      });
    }
    throw new Error({ massage: "Incorrect Password" });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  const findUser = await userModel.findByIdAndDelete(req.params.id);
  if (!findUser) throw new Error({ massage: "User Not Found" });
  return res.send({ success: true, message: "User Deleted Successfully" });
};

export const updateUser = async (req, res) => {
  try {
    if (!req.params.id) throw new Error({ massage: "User Not Found" });
    const checkUser = await userModel.find({ $or: [{ email }, { mobile }] });
    const { name, email, mobile, password } = req.body;
    if (!name || !email || !mobile || !password)
      throw new Error({ massage: "Something Went Wrong" });
    const data = await userModel.findOne({ _id: req.params.id });
    data.name = name;
    data.email = email;
    data.mobile = mobile;
    data.password = password;
    const saveData = await data.save();
    if (!saveData) throw new Error({ massage: "Something Went Wrong" });
    return res.send({ success: true, message: "User Updated Successfully" });
  } catch (err) {
    console.log("err", err);
    res.send({ success: false, message: error.message });
  }
};
