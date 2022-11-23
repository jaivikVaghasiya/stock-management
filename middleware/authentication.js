import message from "../helper/message.js";
import jwt from "jsonwebtoken"
import userModel from "../model/user.js";

import moment from "moment"

/**
 * This function use to authenticate user
 * @param {*} req.headers token header
 * @param {*} next call error if occurred
 * @returns verify token
 */
const authenticateUser = async (req, res, next) => {
  try {
    if (!req.headers.authorization) {
      return res.status(403).send(message.UNAUTHORIZE);
    }
    const token = req.headers.authorization.split(" ")[1];
    const decodeToken = jwt.verify(token, process.env.SECURITY_KEY);
    const expiryToken = moment().unix() > decodeToken.exp;
    if (expiryToken) throw new Error({message:"Invalid Token"});
    let user = await userModel.findOne({ _id: decodeToken._id })
    req.user = user
    next();
  } catch (error) {
    next(error)
  }
};

export default authenticateUser;  