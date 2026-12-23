
"use client";

import { useEffect, useState } from "react";

export default function ProductsPage() {
  const initialForm = {
    name: "",
    slug: "",
    brand: "",
    category: "",
    gender: "",
    shortDescription: "",
    fullDescription: "",
  };

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);

  const [selectedImages, setSelectedImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [imagesToRemove, setImagesToRemove] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // CREATE IMAGE PREVIEWS
  useEffect(() => {
    const urls = selectedImages.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedImages]);

  // READ ALL PRODUCTS
  const fetchProducts = async () => {
    try {
      setFetching(true);
      setError("");

      const response = await fetch("/api/products");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch products");
      }

      setProducts(data.products || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // AUTO GENERATE SLUG FROM NAME
  const handleNameChange = (e) => {
    const name = e.target.value;

    setForm((prev) => ({
      ...prev,
      name,
      slug: prev.slug
        ? prev.slug
        : name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
    }));
  };

  // HANDLE IMAGE SELECTION
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);

    const validFiles = files.filter((file) => {
      if (!file.type.startsWith("image/")) {
        setError(`${file.name} is not a valid image`);
        return false;
      }

      if (file.size > 10 * 1024 * 1024) {
        setError(`${file.name} exceeds the 10MB limit`);
        return false;
      }

      return true;
    });

    const remainingExisting = existingImages.length;

    if (
      remainingExisting +
        selectedImages.length +
        validFiles.length >
      10
    ) {
      setError("Maximum 10 product images are allowed");
      e.target.value = "";
      return;
    }

    setSelectedImages((prev) => [...prev, ...validFiles]);

    setError("");
    e.target.value = "";
  };

  // REMOVE SELECTED IMAGE
  const removeSelectedImage = (index) => {
    setSelectedImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // MARK EXISTING IMAGE FOR REMOVAL
  const removeExistingImage = (publicId) => {
    setExistingImages((prev) =>
      prev.filter((image) => image.publicId !== publicId)
    );

    setImagesToRemove((prev) => [...prev, publicId]);
  };

  // CREATE / UPDATE PRODUCT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const isEditing = Boolean(editingId);

      if (
        existingImages.length + selectedImages.length >
        10
      ) {
        throw new Error("Maximum 10 product images are allowed");
      }

      const formData = new FormData();

      // APPEND PRODUCT FIELDS
      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // APPEND NEW IMAGES
      selectedImages.forEach((file) => {
        formData.append("images", file);
      });

      // APPEND IMAGES TO REMOVE
      if (isEditing) {
        formData.append(
          "removeImagePublicIds",
          JSON.stringify(imagesToRemove)
        );
      }

      const url = isEditing
        ? `/api/products/${editingId}`
        : "/api/products";

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      setSuccess(
        isEditing
          ? "Product updated successfully!"
          : "Product created successfully!"
      );

      resetForm();

      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // EDIT PRODUCT
  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      slug: product.slug || "",
      brand: product.brand || "",
      category: product.category || "",
      gender: product.gender || "",
      shortDescription: product.shortDescription || "",
      fullDescription: product.fullDescription || "",
    });

    setSelectedImages([]);
    setExistingImages(product.images || []);
    setImagesToRemove([]);

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // RESET FORM
  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);

    setSelectedImages([]);
    setExistingImages([]);
    setImagesToRemove([]);
  };

  // CANCEL EDIT
  const handleCancelEdit = () => {
    resetForm();
    setError("");
    setSuccess("");
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setSuccess("Product deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      await fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          Product Management
        </h1>

        {/* ALERTS */}

        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-5">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded mb-5">
            {success}
          </div>
        )}

        {/* PRODUCT FORM */}

        <section className="bg-white rounded-xl shadow p-6 mb-10">

          <h2 className="text-xl font-semibold mb-6">
            {editingId ? "Update Product" : "Add New Product"}
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* PRODUCT NAME */}

              <input
                name="name"
                value={form.name}
                onChange={handleNameChange}
                placeholder="Product Name"
                required
                className="border p-3 rounded"
              />

              {/* SLUG */}

              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="Product Slug"
                required
                className="border p-3 rounded"
              />

              {/* BRAND */}

              <input
                name="brand"
                value={form.brand}
                onChange={handleChange}
                placeholder="Brand"
                required
                className="border p-3 rounded"
              />

              {/* CATEGORY */}

              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Category"
                required
                className="border p-3 rounded"
              />

              {/* GENDER */}

              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
                className="border p-3 rounded"
              >
                <option value="">Select Gender</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Unisex">Unisex</option>
              </select>

              {/* SHORT DESCRIPTION */}

              <input
                name="shortDescription"
                value={form.shortDescription}
                onChange={handleChange}
                placeholder="Short Description"
                required
                className="border p-3 rounded"
              />

              {/* FULL DESCRIPTION */}

              <textarea
                name="fullDescription"
                value={form.fullDescription}
                onChange={handleChange}
                placeholder="Full Product Description"
                rows={4}
                required
                className="border p-3 rounded md:col-span-2"
              />

            </div>

            {/* IMAGE UPLOAD */}

            <div className="mt-7">

              <h3 className="font-semibold mb-3">
                Product Images (Maximum 10)
              </h3>

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                className="border p-3 rounded w-full"
              />

              <p className="text-sm text-gray-500 mt-2">
                Select multiple images. Each image must be
                smaller than 10MB.
              </p>

            </div>

            {/* EXISTING IMAGES */}

            {existingImages.length > 0 && (
              <div className="mt-6">

                <h3 className="font-semibold mb-3">
                  Existing Images
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

                  {existingImages.map((image) => (

                    <div
                      key={image.publicId}
                      className="border rounded-lg p-2"
                    >

                      <img
                        src={image.url}
                        alt="Product"
                        className="w-full h-32 object-cover rounded"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          removeExistingImage(image.publicId)
                        }
                        className="bg-red-600 text-white w-full mt-2 py-2 rounded"
                      >
                        Remove
                      </button>

                    </div>

                  ))}

                </div>

              </div>
            )}

            {/* NEW IMAGE PREVIEWS */}

            {previewUrls.length > 0 && (
              <div className="mt-6">

                <h3 className="font-semibold mb-3">
                  New Images
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

                  {previewUrls.map((url, index) => (

                    <div
                      key={index}
                      className="border rounded-lg p-2"
                    >

                      <img
                        src={url}
                        alt="New product preview"
                        className="w-full h-32 object-cover rounded"
                      />

                      <button
                        type="button"
                        onClick={() => removeSelectedImage(index)}
                        className="bg-red-600 text-white w-full mt-2 py-2 rounded"
                      >
                        Remove
                      </button>

                    </div>

                  ))}

                </div>

              </div>
            )}

            {/* FORM BUTTONS */}

            <div className="flex gap-3 mt-7">

              <button
                type="submit"
                disabled={loading}
                className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : editingId
                  ? "Update Product"
                  : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-gray-200 px-6 py-3 rounded"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>
        </section>

        {/* ALL PRODUCTS */}

        <section>

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-xl font-semibold">
              All Products ({products.length})
            </h2>

            <button
              onClick={fetchProducts}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Refresh
            </button>

          </div>

          {fetching ? (
            <p>Loading products...</p>
          ) : products.length === 0 ? (
            <p className="bg-white p-6 rounded">
              No products found.
            </p>
          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              {products.map((product) => (

                <div
                  key={product._id}
                  className="bg-white rounded-xl shadow p-5"
                >

                  {/* MAIN PRODUCT IMAGE */}

                  {product.mainImage && (
                    <img
                      src={product.mainImage}
                      alt={product.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  )}

                  <h3 className="text-xl font-bold">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 mt-1">
                    {product.brand}
                  </p>

                  <p className="mt-3">
                    Slug: {product.slug}
                  </p>

                  <p>
                    Category: {product.category}
                  </p>

                  <p>
                    Gender: {product.gender}
                  </p>

                  <p className="text-gray-600 mt-3">
                    {product.shortDescription}
                  </p>

                  <p className="text-sm text-gray-500 mt-2">
                    Images: {product.images?.length || 0}
                  </p>

                  <div className="flex gap-3 mt-5">

                    <button
                      onClick={() => handleEdit(product)}
                      className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product._id)}
                      className="bg-red-600 text-white px-4 py-2 rounded"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>
    </main>
  );
}
