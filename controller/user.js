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
      throw new Error({ message: "something went wrong" });
    const checkUser = await userModel.find({ $or: [{ email }, { mobile }] });
    if (checkUser.length != 0) {
      throw new Error({ massage: "user already exist" });
    }
    const data = await userModel.create({
      name,
      email,
      mobile,
      password,
    });
    if (!data) throw new Error({ massage: "please provide right data" });

    res.send({ success: true, message: "User created successfully" });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, mobile, password } = req.body;
    if ((!email && !mobile) || !password)
      throw new Error({ massage: "something went wrong" });
    const data = await userModel.findOne({ $or: [{ email }, { mobile }] });
    if (!data) throw new Error({ massage: "user not found" });
    if (data && data.password == password) {
      const accessToken = generateToken(data._id, process.env.EXPIRE_TOKEN);
      const userData = {
        id: data._id,
        firstName: data.firstName,
        token: accessToken,
      };
      return res.send({
        success: true,
        message: "login successfully",
        data: userData,
      });
    }
    throw new Error({ massage: "Incorrect password" });
  } catch (error) {
    res.send({ success: false, message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  const findUser = await userModel.findByIdAndDelete(req.params.id);
  if (!findUser) throw new Error({ massage: "user not found" });
  return res.send({ success: true, message: "User Deleted Successfully" });
};

export const updateUser = async (req, res) => {
  try {
    if (!req.params.id) throw new Error({ massage: "user not found" });
    const checkUser = await userModel.find({ $or: [{ email }, { mobile }] });
    const { name, email, mobile, password } = req.body;
    if (!name || !email || !mobile || !password)
      throw new Error({ massage: "something went wrong" });
    const data = await userModel.findOne({ _id: req.params.id });
    data.name = name;
    data.email = email;
    data.mobile = mobile;
    data.password = password;
    const saveData = await data.save();
    if (!saveData) throw new Error({ massage: "something went wrong" });
    return res.send({ success: true, message: "User updated Successfully" });
  } catch (err) {
    console.log("err", err);
    res.send({ success: false, message: error.message });
  }
};
