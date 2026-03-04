import * as repo from "../repositories/category.repository.js";

export const createCategory = async (data) => {
  const { name, parentId } = data;

  const category = await repo.createCategory({
    name,
    parent: parentId || null
  });

  if (parentId) {
    await repo.addSubcategory(parentId, category._id);
  }

  return category;
};

export const getCategoryById = async (id) => {
  const category = await repo.findCategoryById(id);

  if (!category) {
    throw new Error("Category not found");
  }

  return category;
};

export const getAllCategories = async () => {
  return repo.getAllCategories();
};