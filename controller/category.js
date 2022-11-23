import categoryModel from "../model/category.js";

export const addCategory = async (req, res) => {
  try {
    const { name, status } = req.body;
    if (!name) return res.send({ message: "Enter Valid Data" });
    const foundItem = await categoryModel.findOne({ name });
    if (foundItem) return res.send({ message: "Category Already Exist" });
    const data = new categoryModel({
      name,
      status,
    });
    if (!data) return res.send({ message: "Something Went Wrong" });
    await data.save();
    return res
      .status(200)
      .send({ success: true, massage: "category added successfully" });
  } catch (error) {
    console.log(error);
    res.status(400).send({ success: false, message: error.message });
  }
};

export const getCategory = async (req, res) => {
  try {
    const data = await categoryModel.find();
    res.status(200).send({
      success: true,
      massage: data,
    });
  } catch (error) {
    console.log(error);

    res.status(400).send({ success: false, message: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    if (!req.params.id) return res.send({ message: "Category not found" });
    const { name } = req.body;
    const data = await categoryModel.findOne({ _id: req.params.id });
    data.name = name;
    const saveData = await data.save();
    if (!saveData) return res.send({ message: "something went wrong" });
    return res.send({
      success: true,
      message: "category updated Successfully",
    });
  } catch (err) {
    res.send({ success: false, message: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const findCategory = await categoryModel.findByIdAndDelete(req.params.id);
    if (!findCategory) return res.send({ message: "Category not found" });
    return res.send({
      success: true,
      message: "Category Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ success: false, message: error.message });
  }
};
