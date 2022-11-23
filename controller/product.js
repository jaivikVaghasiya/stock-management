import productModel from "../model/product.js";
import { uploadFile, deleteFile } from "../helper/index.js";

export const addProduct = async (req, res) => {
  try {
    const { name, categoryId, price, stoke } = req.body;
    const foundItem = await productModel.findOne({ name });
    if (foundItem) return res.send({ massage: "Product Already Exist" });
    if (!req.files) return res.send({ massage: "Please Provide Image" });

    if (!name || !categoryId || !price || !stoke)
      return res.send({ massage: "Please Provide Product Details" });
    const item = new productModel({
      name,
      categoryId,
      price,
      stoke,
    });
    const file = uploadFile(item._id, req.files.image);
    item.image = file;
    const productData = await item.save();
    return res.status(200).send({
      success: true,
      massage: "Product Added Successfully",
    });
  } catch (error) {
    res.status({ success: false, message: error.message });
  }
};
export const getProduct = async (req, res) => {
  try {
    const data = await productModel.aggregate([
      {
        $match: { isDeleted: false },
      },
      {
        $lookup: {
          from: "categories",
          localField: "categoryId",
          foreignField: "_id",
          as: "category",
        },
      },
      {
        $project: {
          name: 1,
          category: { $arrayElemAt: ["$category.name", 0] },
          price: 1,
          stoke: 1,
          image: { $concat: [process.env.BASE_URL, "$image"] },
        },
      },
    ]);
    res.status(200).send({
      success: true,
      massage: data,
    });
  } catch (error) {
    res.status(400).send({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const findProduct = await productModel.findByIdAndDelete(req.params.id);

    const deleteImage = deleteFile(findProduct);
    if (deleteImage == false)
      return res.send({ message: "Directory Path Not Found" });
    if (!findProduct) return res.send({ message: "Product Not Found" });
    return res.send({ success: true, message: "Product Deleted Successfully" });
  } catch (error) {
    res.status(400).send({ success: false, message: error.message });
  }
};

export const updateStoke = async (req, res) =>{
  try {
    const { stoke } = req.body;
    const data = await productModel.findOne({ _id: req.params.id });
    data.stoke = stoke;
    const saveData = await data.save();
    if (!saveData) return res.send({ message: "Something Went Wrong" });
    return res.send({
      success: true,
      message: "Stoke Updated Successfully",
    });
  } catch (err) {
    res.send({ success: false, message: err.message });
  }

}

export const updateProduct = async (req, res) => {
  try {
    if (!req.params.id) return res.send({ message: "Product Not Found" });
    const { name, price, categoryId, stoke } = req.body;

    const data = await productModel.findOne({ _id: req.params.id });
    data.name = name;
    if (req.files) {
      const deleteImage = deleteFile(data.image);
      const file = uploadFile(data._id, req.files.image);
      data.image = file;
    }
    data.name = name;
    data.stoke = stoke;
    data.price = price;
    data.categoryId = categoryId;
    const saveData = await data.save();
    if (!saveData) return res.send({ message: "Something Went Wrong" });
    return res.send({ success: true, message: "Product Updated Successfully" });
  } catch (err) {
    res.send({ success: false, message: err.message });
  }
};


