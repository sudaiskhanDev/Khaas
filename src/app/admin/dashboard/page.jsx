"use client";

import { useEffect, useMemo, useState } from "react";

const initialForm = {
  name: "",
  slug: "",
  brand: "",
  category: "",
  gender: "",
  shortDescription: "",
  fullDescription: "",
};

function Icon({ name, className = "h-4 w-4" }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  switch (name) {
    case "search":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "plus":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "refresh":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2" />
          <path d="M21 3v6h-6M3 21v-6h6" />
        </svg>
      );
    case "edit":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      );
    case "trash":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M3 6h18" />
          <path d="M8 6V4h8v2" />
          <path d="M19 6l-1 14H6L5 6" />
          <path d="M10 11v6M14 11v6" />
        </svg>
      );
    case "upload":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M12 16V4" />
          <path d="m7 9 5-5 5 5" />
          <path d="M4 20h16" />
        </svg>
      );
    case "x":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      );
    case "package":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="m7.5 4.3 9 5.2" />
          <path d="M21 8.5v7L12 21l-9-5.5v-7L12 3l9 5.5Z" />
          <path d="M3.3 8.5 12 13.5l8.7-5" />
        </svg>
      );
    case "image":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      );
    case "tag":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M20.6 13.4 12 22l-9-9V4h9l8.6 8.6a1.4 1.4 0 0 1 0 2Z" />
          <circle cx="7.5" cy="7.5" r="1" />
        </svg>
      );
    case "users":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "bell":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      );
    case "check":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="m20 6-11 11-5-5" />
        </svg>
      );
    case "alert":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
          <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        </svg>
      );
    case "trend-up":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="m3 17 6-6 4 4 8-8" />
          <path d="M14 7h7v7" />
        </svg>
      );
    case "sparkle":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5Z" />
          <path d="m19 15-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7Z" />
        </svg>
      );
    default:
      return null;
  }
}

function StatCard({ icon, label, value, hint }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-[0_18px_40px_-22px_rgba(120,50,0,0.35)] ring-1 ring-stone-200/70 transition hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-22px_rgba(120,50,0,0.45)]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-stone-600">{label}</p>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-orange-50 text-orange-600">
          <Icon name={icon} className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-stone-950">
        {value}
      </p>
      <p className="mt-1 text-xs text-stone-500">{hint}</p>
    </div>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">
        {label}
      </span>
      {children}
    </label>
  );
}

export default function ProductsPage() {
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

  // UI-only state
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [dragActive, setDragActive] = useState(false);

  const isEditing = Boolean(editingId);

  const fieldClass =
    "w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-500/10";

  // CREATE IMAGE PREVIEWS
  useEffect(() => {
    const urls = selectedImages.map((file) => URL.createObjectURL(file));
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
    setForm((prev) => ({ ...prev, [name]: value }));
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

  // SHARED VALIDATION + ADDITION FOR FILES
  const addImages = (files) => {
    if (!files.length) return;
    let hasInvalid = false;

    const validFiles = files.filter((file) => {
      if (!file.type.startsWith("image/")) {
        setError(`${file.name} is not a valid image`);
        hasInvalid = true;
        return false;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError(`${file.name} exceeds the 10MB limit`);
        hasInvalid = true;
        return false;
      }
      return true;
    });

    if (
      existingImages.length + selectedImages.length + validFiles.length > 10
    ) {
      setError("Maximum 10 product images are allowed");
      return;
    }

    if (validFiles.length > 0) {
      setSelectedImages((prev) => [...prev, ...validFiles]);
    }

    if (!hasInvalid) setError("");
  };

  // HANDLE IMAGE SELECTION
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    addImages(files);
    e.target.value = "";
  };

  // HANDLE DRAG & DROP
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files || []);
    addImages(files);
  };

  // REMOVE SELECTED IMAGE
  const removeSelectedImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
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

      const editing = Boolean(editingId);

      if (existingImages.length + selectedImages.length > 10) {
        throw new Error("Maximum 10 product images are allowed");
      }

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      selectedImages.forEach((file) => {
        formData.append("images", file);
      });

      if (editing) {
        formData.append(
          "removeImagePublicIds",
          JSON.stringify(imagesToRemove)
        );
      }

      const url = editing ? `/api/products/${editingId}` : "/api/products";

      const response = await fetch(url, {
        method: editing ? "PUT" : "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      setSuccess(
        editing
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
    scrollToForm();
  };

  // RESET FORM
  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setSelectedImages([]);
    setExistingImages([]);
    setImagesToRemove([]);
    setDragActive(false);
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
      if (editingId === id) resetForm();
      await fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const scrollToForm = () => {
    document
      .getElementById("product-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // DERIVED DATA
  const stats = useMemo(() => {
    const brands = new Set(products.map((p) => p.brand).filter(Boolean));
    const categories = new Set(
      products.map((p) => p.category).filter(Boolean)
    );
    const images = products.reduce(
      (total, p) => total + (p.images?.length || 0),
      0
    );
    return {
      total: products.length,
      images,
      brands: brands.size,
      categories: categories.size,
    };
  }, [products]);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(products.map((p) => p.category).filter(Boolean))
      ),
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q) ||
        p.slug?.toLowerCase().includes(q) ||
        p.shortDescription?.toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === "all" || p.category === categoryFilter;
      const matchesGender =
        genderFilter === "all" || p.gender === genderFilter;
      return matchesSearch && matchesCategory && matchesGender;
    });
  }, [products, search, categoryFilter, genderFilter]);

  const imageCount = existingImages.length + selectedImages.length;

  return (
    <main className="min-h-screen bg-[#f6f1ea] text-stone-950">
      {/* HERO */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#2b0a08] via-[#8a230a] to-[#ff7c1a]">
        <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-orange-300/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-red-500/25 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 pt-6 md:px-10">
          {/* NAV */}
          <nav className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 text-white ring-1 ring-white/25">
                <Icon name="sparkle" className="h-5 w-5" />
              </div>
              <span className="hidden text-sm font-semibold tracking-[0.18em] text-white/80 sm:block">
                CATALOG OS
              </span>
            </div>

            <div className="hidden items-center gap-1 rounded-full bg-white/10 p-1 ring-1 ring-white/15 md:flex">
              {["Dashboard", "Products", "Media", "Activity", "Reports"].map(
                (item) => (
                  <span
                    key={item}
                    className={`cursor-default rounded-full px-4 py-2 text-xs font-semibold transition ${
                      item === "Products"
                        ? "bg-white text-stone-950"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item}
                  </span>
                )
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Notifications"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
              >
                <Icon name="bell" className="h-4 w-4" />
              </button>
              <div className="grid h-10 w-10 place-items-center rounded-full bg-white text-sm font-bold text-stone-900 ring-2 ring-white/40">
                N
              </div>
            </div>
          </nav>

          {/* HERO CONTENT */}
          <div className="relative mt-10 grid gap-8 pb-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-sm font-medium text-orange-200/90">
                Track your products, media, and catalog activity
              </p>
              <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-5xl">
                Welcome back,
                <br />
                to your catalog!
              </h1>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-stone-950 shadow-lg shadow-black/10 transition hover:bg-orange-50"
                >
                  <Icon name="plus" className="h-4 w-4" />
                  Add product
                </button>
                <button
                  type="button"
                  onClick={fetchProducts}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <Icon name="refresh" className="h-4 w-4" />
                  Sync catalog
                </button>
              </div>
            </div>

            {/* GLASS CATALOG CARD */}
            <div className="relative">
              <div className="rounded-[28px] border border-white/20 bg-white/15 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl">
                <div className="flex items-center justify-between text-xs font-semibold tracking-[0.14em] text-white/70">
                  <span>•••• {String(stats.total).padStart(4, "0")}</span>
                  <span>CATALOG</span>
                </div>

                <p className="mt-6 text-4xl font-semibold tracking-tight text-white">
                  {stats.total}
                </p>
                <p className="text-sm text-white/60">products in workspace</p>

                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-black/15 p-3">
                    <p className="text-white/55">Images</p>
                    <p className="mt-1 font-semibold text-white">
                      {stats.images}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-black/15 p-3">
                    <p className="text-white/55">Brands</p>
                    <p className="mt-1 font-semibold text-white">
                      {stats.brands}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* OVERLAPPING STAT CARDS */}
      <div className="relative mx-auto -mt-16 max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            icon="package"
            label="Products"
            value={stats.total}
            hint="Total catalog records"
          />
          <StatCard
            icon="image"
            label="Images"
            value={stats.images}
            hint="Uploaded media"
          />
          <StatCard
            icon="tag"
            label="Brands"
            value={stats.brands}
            hint="Unique brand names"
          />
          <StatCard
            icon="users"
            label="Categories"
            value={stats.categories}
            hint="Active product groups"
          />
        </div>
      </div>

      {/* ALERTS */}
      <div className="mx-auto mt-6 max-w-7xl space-y-3 px-4 md:px-8">
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm"
          >
            <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {success && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 shadow-sm"
          >
            <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}
      </div>

      {/* WORKSPACE */}
      <div className="mx-auto mt-6 max-w-7xl px-4 pb-16 md:px-8">
        <div className="grid gap-6 xl:grid-cols-[440px_minmax(0,1fr)]">
          {/* PRODUCT FORM */}
          <section
            id="product-form"
            className="self-start rounded-[28px] bg-white p-6 shadow-[0_18px_40px_-25px_rgba(120,50,0,0.35)] ring-1 ring-stone-200/70 md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange-600">
                  {isEditing ? "Editing product" : "New product"}
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  {isEditing ? "Update product" : "Add new product"}
                </h2>
                <p className="mt-1 text-sm text-stone-500">
                  Fill in the details and upload up to 10 images.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                {imageCount}/10
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Product name">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleNameChange}
                    placeholder="e.g. Aurora Runner"
                    required
                    className={fieldClass}
                  />
                </Field>

                <Field label="Slug">
                  <input
                    name="slug"
                    value={form.slug}
                    onChange={handleChange}
                    placeholder="aurora-runner"
                    required
                    className={fieldClass}
                  />
                </Field>

                <Field label="Brand">
                  <input
                    name="brand"
                    value={form.brand}
                    onChange={handleChange}
                    placeholder="Brand name"
                    required
                    className={fieldClass}
                  />
                </Field>

                <Field label="Category">
                  <input
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    placeholder="Sneakers"
                    required
                    className={fieldClass}
                  />
                </Field>

                <Field label="Gender">
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                    className={fieldClass}
                  >
                    <option value="">Select gender</option>
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </Field>

                <Field label="Short description">
                  <input
                    name="shortDescription"
                    value={form.shortDescription}
                    onChange={handleChange}
                    placeholder="One-line summary"
                    required
                    className={fieldClass}
                  />
                </Field>

                <Field label="Full description" className="sm:col-span-2">
                  <textarea
                    name="fullDescription"
                    value={form.fullDescription}
                    onChange={handleChange}
                    placeholder="Write a detailed description..."
                    rows={4}
                    required
                    className={`${fieldClass} min-h-[120px] resize-y`}
                  />
                </Field>
              </div>

              {/* IMAGE UPLOAD */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-stone-800">
                    Product images
                  </h3>
                  <span className="text-xs text-stone-500">
                    Max 10 · 10MB each
                  </span>
                </div>

                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleDrop}
                  className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed p-6 text-center transition ${
                    dragActive
                      ? "border-orange-500 bg-orange-50"
                      : "border-stone-200 bg-stone-50 hover:border-orange-300 hover:bg-orange-50/50"
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-orange-600 shadow-sm ring-1 ring-stone-200 transition group-hover:scale-105">
                    <Icon name="upload" className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-stone-800">
                    Drop images here or click to upload
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    PNG, JPG, WEBP · multiple selection supported
                  </p>
                </label>
              </div>

              {/* EXISTING IMAGES */}
              {existingImages.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-stone-800">
                      Existing images
                    </h3>
                    <span className="text-xs text-stone-500">
                      {existingImages.length} saved
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {existingImages.map((image) => (
                      <div
                        key={image.publicId}
                        className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-50"
                      >
                        <img
                          src={image.url}
                          alt="Product"
                          className="h-24 w-full object-cover"
                        />
                        <button
                          type="button"
                          aria-label="Remove existing image"
                          onClick={() =>
                            removeExistingImage(image.publicId)
                          }
                          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-stone-950/80 text-white transition hover:bg-red-600"
                        >
                          <Icon name="x" className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* NEW PREVIEWS */}
              {previewUrls.length > 0 && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-stone-800">
                      New image previews
                    </h3>
                    <span className="text-xs text-stone-500">
                      {previewUrls.length} ready
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {previewUrls.map((url, index) => (
                      <div
                        key={url}
                        className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-stone-50"
                      >
                        <img
                          src={url}
                          alt="New product preview"
                          className="h-24 w-full object-cover"
                        />
                        <button
                          type="button"
                          aria-label="Remove selected image"
                          onClick={() => removeSelectedImage(index)}
                          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-stone-950/80 text-white transition hover:bg-red-600"
                        >
                          <Icon name="x" className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 transition hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    "Please wait..."
                  ) : (
                    <>
                      <Icon
                        name={isEditing ? "check" : "plus"}
                        className="h-4 w-4"
                      />
                      {isEditing ? "Update product" : "Add product"}
                    </>
                  )}
                </button>

                {isEditing && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="inline-flex items-center justify-center rounded-full border border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* PRODUCT LIBRARY */}
          <section className="min-w-0">
            <div className="rounded-[28px] bg-white p-5 shadow-[0_18px_40px_-25px_rgba(120,50,0,0.35)] ring-1 ring-stone-200/70 md:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-orange-600">
                    Product library
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                    All products{" "}
                    <span className="text-stone-400">
                      ({filteredProducts.length}
                      {filteredProducts.length !== products.length
                        ? ` / ${products.length}`
                        : ""}
                      )
                    </span>
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={fetchProducts}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
                >
                  <Icon name="refresh" className="h-4 w-4" />
                  Refresh
                </button>
              </div>

              {/* FILTERS */}
              <div className="mt-5 grid gap-3 md:grid-cols-[1fr_auto_auto]">
                <div className="relative">
                  <Icon
                    name="search"
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products, brands, slugs..."
                    className="w-full rounded-full border border-stone-200 bg-stone-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>

                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="rounded-full border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                >
                  <option value="all">All categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>

                <select
                  value={genderFilter}
                  onChange={(e) => setGenderFilter(e.target.value)}
                  className="rounded-full border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                >
                  <option value="all">All genders</option>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Unisex">Unisex</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              {fetching ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={index}
                      className="h-80 animate-pulse rounded-3xl bg-white ring-1 ring-stone-200/70"
                    />
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-stone-300 bg-white/70 p-10 text-center">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-orange-600">
                    <Icon name="package" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">
                    {products.length === 0
                      ? "No products yet"
                      : "No products match your filters"}
                  </h3>
                  <p className="mx-auto mt-1 max-w-sm text-sm text-stone-500">
                    {products.length === 0
                      ? "Add your first product using the form to start building the catalog."
                      : "Try changing the search term, category, or gender filter."}
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {filteredProducts.map((product) => {
                    const image =
                      product.mainImage || product.images?.[0]?.url;

                    return (
                      <article
                        key={product._id}
                        className="group overflow-hidden rounded-3xl bg-white shadow-[0_18px_40px_-25px_rgba(120,50,0,0.35)] ring-1 ring-stone-200/70 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_50px_-25px_rgba(120,50,0,0.5)]"
                      >
                        <div className="relative h-44 overflow-hidden bg-stone-100">
                          {image ? (
                            <img
                              src={image}
                              alt={product.name}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="grid h-full place-items-center text-stone-300">
                              <Icon name="image" className="h-10 w-10" />
                            </div>
                          )}

                          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                            <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-stone-700 backdrop-blur">
                              {product.category || "Uncategorized"}
                            </span>
                            <span className="rounded-full bg-stone-950/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                              {product.gender || "Unisex"}
                            </span>
                          </div>
                        </div>

                        <div className="p-5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h3 className="truncate text-lg font-bold tracking-tight">
                                {product.name}
                              </h3>
                              <p className="mt-1 text-sm text-stone-500">
                                {product.brand}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                              {product.images?.length || 0} images
                            </span>
                          </div>

                          <p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-600">
                            {product.shortDescription}
                          </p>

                          <div className="mt-4 flex items-center gap-2 rounded-xl bg-stone-50 px-3 py-2 text-xs text-stone-500">
                            <Icon name="tag" className="h-3.5 w-3.5" />
                            <span className="truncate">{product.slug}</span>
                          </div>

                          <div className="mt-5 flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleEdit(product)}
                              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
                            >
                              <Icon name="edit" className="h-4 w-4" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(product._id)}
                              className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                            >
                              <Icon name="trash" className="h-4 w-4" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}