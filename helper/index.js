import jwt from "jsonwebtoken";
import path from "path";
import fs from "fs";
import message from "./message.js";

export const generateToken = (userId, expireTime) => {
  const token = jwt.sign({ _id: `${userId}` }, process.env.SECURITY_KEY, {
    expiresIn: expireTime,
  });
  return token;
};

export const uploadFile = (productId, file) => {
  const path = `./uploads/${productId}`;
  if (!fs.existsSync(path)) {
    fs.mkdirSync(path, { recursive: true });
  }
  const imagePath = `/uploads/${productId}/${file.name}`;
  file.mv(`./uploads/${productId}/${file.name}`, (err) => {
    if (err) {
      return err;
    }
  });
  return imagePath;

  imageData.push({
    path: `/uploads/${productId}/${image.name}`,
    productId: productId,
  });
};

export const deleteFile = (product) => {
  const path = `./uploads/${product._id}`;
  const filename = product.image.split("/")[3];
  if (fs.existsSync(path)) {
    const files = fs.readdirSync(path);
    if (files.length > 0) {
      files.forEach(function (filename) {
        if (fs.statSync(path + "/" + filename).isDirectory()) {
          removeDir(path + "/" + filename);
        } else {
          fs.unlinkSync(path + "/" + filename);
        }
      });
      fs.rmdirSync(path);
    } else {
      fs.rmdirSync(path);
    }
  } else {
    return false;
  }
};
