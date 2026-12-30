
import { useState, useEffect } from "react";
import "../AdminDashboard.css";

function ManageCategories() {
  const [categories, setCategories] = useState(() => {
    try {
      const savedCategories = localStorage.getItem("categories");

      return savedCategories
        ? JSON.parse(savedCategories)
        : [
            { id: 1, name: "Beach" },
            { id: 2, name: "Mountain" },
            { id: 3, name: "Adventure" },
            { id: 4, name: "Historical" },
            { id: 5, name: "Religious" },
            { id: 6, name: "Wildlife" },
            { id: 7, name: "City" }
          ];
    } catch {
      return [];
    }
  });

  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "categories",
      JSON.stringify(categories)
    );
  }, [categories]);

  const handleAddCategory = (e) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      alert("Please enter category name");
      return;
    }

    const alreadyExists = categories.some(
      (category) =>
        category.name.toLowerCase() ===
        categoryName.trim().toLowerCase()
    );

    if (alreadyExists) {
      alert("Category already exists");
      return;
    }

    const newCategory = {
      id: Date.now(),
      name: categoryName.trim()
    };

    setCategories((prev) => [...prev, newCategory]);
    setCategoryName("");

    alert("Category added successfully!");
  };

  const handleDeleteCategory = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (confirmDelete) {
      setCategories((prev) =>
        prev.filter((category) => category.id !== id)
      );

      alert("Category deleted successfully!");
    }
  };

  return (
    <div className="manage-page">

      <div className="manage-header">
        <div>
          <h2>Manage Categories</h2>
          <p>Add, view and manage travel categories.</p>
        </div>

        <span className="status-active">
          Total Categories: {categories.length}
        </span>
      </div>

      <div className="manage-card">
        <h3>Add New Category</h3>

        <form
          className="manage-form"
          onSubmit={handleAddCategory}
        >
          <input
            type="text"
            placeholder="Enter Category Name"
            value={categoryName}
            onChange={(e) =>
              setCategoryName(e.target.value)
            }
          />

          <button type="submit" className="manage-btn">
            + Add Category
          </button>
        </form>
      </div>

      <div className="manage-card">
        <h3>Category List</h3>

        <div className="manage-table-wrapper">
          <table className="manage-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>Category Name</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {categories.length > 0 ? (
                categories.map((category, index) => (
                  <tr key={category.id}>
                    <td>{index + 1}</td>
                    <td>{category.name}</td>
                    <td>
                      <button
                        className="delete-btn"
                        type="button"
                        onClick={() =>
                          handleDeleteCategory(category.id)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="empty-message">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}

export default ManageCategories;
