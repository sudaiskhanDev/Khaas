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
    case "menu":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      );
    case "chart":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M3 3v18h18" />
          <path d="M7 15v3M11 10v8M15 13v5M19 8v10" />
        </svg>
      );
    case "logout":
      return (
        <svg className={className} viewBox="0 0 24 24" {...common}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <path d="m16 17 5-5-5-5" />
          <path d="M21 12H9" />
        </svg>
      );
    default:
      return null;
  }
}

function SidebarContent({ onNavigate }) {
  const items = [
    { label: "Dashboard", icon: "chart" },
    { label: "Products", icon: "package", active: true },
    { label: "Media", icon: "image" },
    { label: "Activity", icon: "sparkle" },
    { label: "Reports", icon: "trend-up" },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-neutral-900 text-white">
          <Icon name="sparkle" className="h-4 w-4" />
        </div>
        <span className="text-sm font-semibold tracking-tight text-neutral-900">
          Catalog OS
        </span>
      </div>

      <nav className="mt-8 flex-1 space-y-1">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={onNavigate}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
              item.active
                ? "bg-neutral-900 text-white"
                : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
            }`}
          >
            <Icon name={item.icon} className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="border-t border-neutral-200 pt-4">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-neutral-900 text-sm font-semibold text-white">
            N
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-neutral-900">Nina</p>
            <p className="truncate text-xs text-neutral-500">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, hint }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-300">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-neutral-500">{label}</span>
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-neutral-100 text-neutral-600">
          <Icon name={icon} className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-neutral-900">
        {value}
      </p>
      <p className="mt-1 text-xs text-neutral-500">{hint}</p>
    </div>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-neutral-700">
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

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [dragActive, setDragActive] = useState(false);

  const [formOpen, setFormOpen] = useState(false);
  const [formMounted, setFormMounted] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isEditing = Boolean(editingId);

  const fieldClass =
    "w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/5";

  useEffect(() => {
    const urls = selectedImages.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedImages]);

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

  useEffect(() => {
    if (formOpen) {
      setFormMounted(true);
      const id = requestAnimationFrame(() => setFormVisible(true));
      return () => cancelAnimationFrame(id);
    }
    setFormVisible(false);
    const t = setTimeout(() => setFormMounted(false), 300);
    return () => clearTimeout(t);
  }, [formOpen]);

  useEffect(() => {
    document.body.style.overflow = formOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [formOpen]);

  useEffect(() => {
    if (!formOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setFormOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [formOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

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

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    addImages(files);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files || []);
    addImages(files);
  };

  const removeSelectedImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (publicId) => {
    setExistingImages((prev) =>
      prev.filter((image) => image.publicId !== publicId)
    );
    setImagesToRemove((prev) => [...prev, publicId]);
  };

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
      setFormOpen(false);
      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setSelectedImages([]);
    setExistingImages([]);
    setImagesToRemove([]);
    setDragActive(false);
  };

  const handleAddNew = () => {
    resetForm();
    setError("");
    setSuccess("");
    setFormOpen(true);
  };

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
    setFormOpen(true);
  };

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
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* DESKTOP SIDEBAR */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-neutral-200 bg-white p-4 lg:block">
        <SidebarContent />
      </aside>

      {/* MOBILE SIDEBAR */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-neutral-950/30"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-64 bg-white p-4 shadow-xl">
            <SidebarContent onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* MAIN AREA */}
      <div className="lg:pl-60">
        {/* TOP NAVBAR */}
        <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/80 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-neutral-600 transition hover:bg-neutral-100 lg:hidden"
            >
              <Icon name="menu" className="h-5 w-5" />
            </button>

            <nav className="flex min-w-0 flex-1 items-center gap-1.5 text-xs text-neutral-400">
              <span className="hidden sm:inline">Catalog</span>
              <span className="hidden sm:inline">/</span>
              <span className="truncate text-neutral-700">Products</span>
            </nav>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Notifications"
                className="relative grid h-9 w-9 place-items-center rounded-lg text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
              >
                <Icon name="bell" className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-orange-500" />
              </button>

              <button
                type="button"
                aria-label="Log out"
                className="hidden h-9 w-9 place-items-center rounded-lg text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900 sm:grid"
              >
                <Icon name="logout" className="h-4 w-4" />
              </button>

              <div className="ml-1 grid h-9 w-9 place-items-center rounded-full bg-neutral-900 text-sm font-semibold text-white">
                N
              </div>
            </div>
          </div>
        </header>

        <main className="px-5 py-8 lg:px-8">
          {/* PAGE HEADER */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
                Products
              </h1>
              <p className="mt-1 text-sm text-neutral-500">
                {stats.total} {stats.total === 1 ? "product" : "products"} in
                your catalog
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchProducts}
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
              >
                <Icon name="refresh" className="h-4 w-4" />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleAddNew}
                className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                <Icon name="plus" className="h-4 w-4" />
                Add product
              </button>
            </div>
          </div>

          {/* ALERTS */}
          {(error || success) && (
            <div className="mt-6 space-y-3">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}
              {success && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                >
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{success}</span>
                </div>
              )}
            </div>
          )}

          {/* STATS */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

          {/* LIBRARY */}
          <section className="mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 p-4">
              <div className="relative min-w-[200px] flex-1">
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products, brands, slugs..."
                  className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-2.5 pl-9 pr-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:ring-4 focus:ring-neutral-900/5"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                aria-label="Filter by category"
                className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white focus:ring-4 focus:ring-neutral-900/5"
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
                aria-label="Filter by gender"
                className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm outline-none transition focus:border-neutral-400 focus:bg-white focus:ring-4 focus:ring-neutral-900/5"
              >
                <option value="all">All genders</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Unisex">Unisex</option>
              </select>
            </div>

            <div className="p-4">
              {fetching ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div
                      key={index}
                      className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
                    >
                      <div className="aspect-[4/3] animate-pulse bg-neutral-100" />
                      <div className="space-y-2 p-4">
                        <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-100" />
                        <div className="h-3 w-1/3 animate-pulse rounded bg-neutral-100" />
                        <div className="h-3 w-full animate-pulse rounded bg-neutral-100" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-neutral-500">
                    <Icon name="package" className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-neutral-900">
                    {products.length === 0
                      ? "No products yet"
                      : "No products match your filters"}
                  </h3>
                  <p className="mt-1 max-w-xs text-sm text-neutral-500">
                    {products.length === 0
                      ? "Add your first product to start building the catalog."
                      : "Try adjusting your search or filter criteria."}
                  </p>
                  {products.length === 0 && (
                    <button
                      type="button"
                      onClick={handleAddNew}
                      className="mt-5 inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
                    >
                      <Icon name="plus" className="h-4 w-4" />
                      Add product
                    </button>
                  )}
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProducts.map((product) => {
                    const image =
                      product.mainImage || product.images?.[0]?.url;

                    return (
                      <article
                        key={product._id}
                        className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition hover:border-neutral-300 hover:shadow-sm"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                          {image ? (
                            <img
                              src={image}
                              alt={product.name}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="grid h-full place-items-center text-neutral-300">
                              <Icon name="image" className="h-8 w-8" />
                            </div>
                          )}

                          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                            <span className="rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-medium text-neutral-700 backdrop-blur">
                              {product.category || "Uncategorized"}
                            </span>
                            <span className="rounded-md bg-neutral-900/80 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">
                              {product.gender || "Unisex"}
                            </span>
                          </div>
                        </div>

                        <div className="p-4">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold text-neutral-900">
                              {product.name}
                            </h3>
                            <p className="mt-0.5 truncate text-xs text-neutral-500">
                              {product.brand}
                            </p>
                          </div>

                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-500">
                            {product.shortDescription}
                          </p>

                          <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
                            <span className="text-[11px] font-medium text-neutral-400">
                              {product.images?.length || 0} images
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleEdit(product)}
                                aria-label={`Edit ${product.name}`}
                                className="grid h-8 w-8 place-items-center rounded-lg text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
                              >
                                <Icon name="edit" className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(product._id)}
                                aria-label={`Delete ${product.name}`}
                                className="grid h-8 w-8 place-items-center rounded-lg text-neutral-500 transition hover:bg-red-50 hover:text-red-600"
                              >
                                <Icon name="trash" className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        </main>
      </div>

      {/* PRODUCT FORM DRAWER */}
      {formMounted && (
        <div className="fixed inset-0 z-50">
          <div
            className={`absolute inset-0 bg-neutral-950/30 transition-opacity duration-300 ${
              formVisible ? "opacity-100" : "opacity-0"
            }`}
            onClick={() => setFormOpen(false)}
          />

          <aside
            className={`absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
              formVisible ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <header className="flex items-start justify-between gap-4 border-b border-neutral-200 px-6 py-5">
              <div>
                <p className="text-xs font-medium text-orange-600">
                  {isEditing ? "Editing product" : "New product"}
                </p>
                <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-neutral-900">
                  {isEditing ? "Update product" : "Add new product"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
              >
                <Icon name="x" className="h-4 w-4" />
              </button>
            </header>

            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col overflow-hidden"
            >
              <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
                <div className="grid grid-cols-2 gap-4">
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
                </div>

                <div className="grid grid-cols-2 gap-4">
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
                </div>

                <div className="grid grid-cols-2 gap-4">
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
                </div>

                <Field label="Full description">
                  <textarea
                    name="fullDescription"
                    value={form.fullDescription}
                    onChange={handleChange}
                    placeholder="Write a detailed description..."
                    rows={4}
                    required
                    className={`${fieldClass} min-h-[110px] resize-y`}
                  />
                </Field>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-neutral-900">
                      Product images
                    </h3>
                    <span className="text-xs text-neutral-500">
                      {imageCount}/10
                    </span>
                  </div>

                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition ${
                      dragActive
                        ? "border-orange-400 bg-orange-50"
                        : "border-neutral-200 bg-neutral-50 hover:border-neutral-300 hover:bg-neutral-100"
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                      className="sr-only"
                    />
                    <div className="grid h-10 w-10 place-items-center rounded-lg bg-white text-neutral-500 shadow-sm ring-1 ring-neutral-200">
                      <Icon name="upload" className="h-4 w-4" />
                    </div>
                    <p className="mt-3 text-sm font-medium text-neutral-700">
                      Drop images here or click to upload
                    </p>
                    <p className="mt-1 text-xs text-neutral-500">
                      PNG, JPG, WEBP · up to 10MB each
                    </p>
                  </label>
                </div>

                {existingImages.length > 0 && (
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-sm font-medium text-neutral-900">
                        Existing images
                      </h3>
                      <span className="text-xs text-neutral-500">
                        {existingImages.length} saved
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {existingImages.map((image) => (
                        <div
                          key={image.publicId}
                          className="group relative overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50"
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
                            className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-neutral-950/80 text-white opacity-0 transition group-hover:opacity-100 hover:bg-red-600"
                          >
                            <Icon name="x" className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {previewUrls.length > 0 && (
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="text-sm font-medium text-neutral-900">
                        New image previews
                      </h3>
                      <span className="text-xs text-neutral-500">
                        {previewUrls.length} ready
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {previewUrls.map((url, index) => (
                        <div
                          key={url}
                          className="group relative overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50"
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
                            className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-neutral-950/80 text-white opacity-0 transition group-hover:opacity-100 hover:bg-red-600"
                          >
                            <Icon name="x" className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <footer className="flex items-center gap-3 border-t border-neutral-200 bg-neutral-50 px-6 py-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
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
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
                >
                  Cancel
                </button>
              </footer>
            </form>
          </aside>
        </div>
      )}
    </div>
  );
}