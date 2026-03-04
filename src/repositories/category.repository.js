import Category from "../models/category.model.js";

export const createCategory = (data) => {
  return Category.create(data);
};

export const findCategoryById = (id) => {
  return Category.findById(id)
    .populate("subcategories")
    .populate("products");
};

export const addSubcategory = (parentId, childId) => {
  return Category.findByIdAndUpdate(
    parentId,
    { $push: { subcategories: childId } },
    { new: true }
  );
};

export const getAllCategories = () => {
  return Category.find();
};