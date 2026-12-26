// "use client";

// import { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// // ============================================
// // ADMIN NAVBAR
// // ============================================

// function AdminNavbar({ onMenuClick }) {
//   const router = useRouter();
//   const [loggingOut, setLoggingOut] = useState(false);

//   const handleLogout = async () => {
//     if (loggingOut) return;

//     try {
//       setLoggingOut(true);

//       const response = await fetch("/api/auth/logout", {
//         method: "POST",
//         credentials: "include",
//       });

//       const data = await response.json().catch(() => ({}));

//       if (!response.ok) {
//         throw new Error(data.message || "Logout failed. Please try again.");
//       }

//       router.replace("/");
//       router.refresh();
//     } catch (error) {
//       console.error("Admin logout error:", error);
//       window.alert(error.message || "Unable to logout. Please try again.");
//       setLoggingOut(false);
//     }
//   };

//   return (
//     <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
//       <div className="flex h-16 items-center gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">

//         {/* MOBILE MENU */}

//         <button
//           type="button"
//           onClick={onMenuClick}
//           aria-label="Open admin menu"
//           className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-neutral-700 transition-colors duration-200 hover:bg-neutral-100 lg:hidden"
//         >
//           <svg
//             className="h-5 w-5"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.6"
//             strokeLinecap="round"
//             aria-hidden="true"
//           >
//             <path d="M4 6h16M4 12h16M4 18h16" />
//           </svg>
//         </button>

//         {/* BRAND */}

//         <Link
//           href="/"
//           className="flex shrink-0 flex-col items-start leading-none"
//           aria-label="Khaas Fragrance home"
//         >
//           <span className="font-serif text-[22px] font-semibold tracking-[0.02em] text-neutral-950 sm:text-[24px]">
//             Khaas
//           </span>
//           <span className="mt-1 text-[7px] font-medium uppercase tracking-[0.42em] text-neutral-500 sm:text-[8px]">
//             Fragrance
//           </span>
//         </Link>

//         <div className="mx-3 hidden h-8 w-px bg-neutral-200 sm:block" />

//         {/* NAV */}

//         <nav
//           aria-label="Admin navigation"
//           className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2"
//         >
//           <Link
//             href="/"
//             className="rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-950 sm:px-4 sm:text-[11px]"
//           >
//             Home
//           </Link>

//           <span
//             aria-current="page"
//             className="rounded-full bg-neutral-950 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:px-4 sm:text-[11px]"
//           >
//             Products
//           </span>
//         </nav>

//         {/* LOGOUT */}

//         <button
//           type="button"
//           onClick={handleLogout}
//           disabled={loggingOut}
//           className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-neutral-950 px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#B8955B] disabled:cursor-not-allowed disabled:opacity-60 sm:px-5 sm:text-[11px]"
//         >
//           <svg
//             className="h-4 w-4"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.6"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             aria-hidden="true"
//           >
//             <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
//             <path d="m16 17 5-5-5-5M21 12H9" />
//           </svg>
//           <span className="hidden sm:inline">
//             {loggingOut ? "Logging out..." : "Logout"}
//           </span>
//         </button>
//       </div>
//     </header>
//   );
// }

// // ============================================
// // INITIAL FORM
// // ============================================

// const initialForm = {
//   name: "",
//   slug: "",
//   brand: "",
//   category: "",
//   gender: "",
//   price: "",
//   shortDescription: "",
//   fullDescription: "",
// };

// // ============================================
// // ICON COMPONENT
// // ============================================

// function Icon({ name, className = "h-4 w-4" }) {
//   const common = {
//     fill: "none",
//     stroke: "currentColor",
//     strokeWidth: 1.8,
//     strokeLinecap: "round",
//     strokeLinejoin: "round",
//     "aria-hidden": "true",
//   };

//   switch (name) {
//     case "search":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <circle cx="11" cy="11" r="7" />
//           <path d="m20 20-3.5-3.5" />
//         </svg>
//       );

//     case "plus":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M12 5v14M5 12h14" />
//         </svg>
//       );

//     case "refresh":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M21 12a9 9 0 0 1-15.5 6.2M3 12a9 9 0 0 1 15.5-6.2" />
//           <path d="M21 3v6h-6M3 21v-6h6" />
//         </svg>
//       );

//     case "edit":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M12 20h9" />
//           <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
//         </svg>
//       );

//     case "trash":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M3 6h18" />
//           <path d="M8 6V4h8v2" />
//           <path d="M19 6l-1 14H6L5 6" />
//           <path d="M10 11v6M14 11v6" />
//         </svg>
//       );

//     case "upload":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M12 16V4" />
//           <path d="m7 9 5-5 5 5" />
//           <path d="M4 20h16" />
//         </svg>
//       );

//     case "x":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M18 6 6 18M6 6l12 12" />
//         </svg>
//       );

//     case "package":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="m7.5 4.3 9 5.2" />
//           <path d="M21 8.5v7L12 21l-9-5.5v-7L12 3l9 5.5Z" />
//           <path d="M3.3 8.5 12 13.5l8.7-5" />
//         </svg>
//       );

//     case "image":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <rect x="3" y="3" width="18" height="18" rx="3" />
//           <circle cx="8.5" cy="8.5" r="1.5" />
//           <path d="m21 15-5-5L5 21" />
//         </svg>
//       );

//     case "tag":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M20.6 13.4 12 22l-9-9V4h9l8.6 8.6a1.4 1.4 0 0 1 0 2Z" />
//           <circle cx="7.5" cy="7.5" r="1" />
//         </svg>
//       );

//     case "users":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
//           <circle cx="9" cy="7" r="4" />
//           <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
//           <path d="M16 3.13a4 4 0 0 1 0 7.75" />
//         </svg>
//       );

//     case "bell":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
//           <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
//         </svg>
//       );

//     case "check":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="m20 6-11 11-5-5" />
//         </svg>
//       );

//     case "alert":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M12 9v4" />
//           <path d="M12 17h.01" />
//           <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
//         </svg>
//       );

//     case "trend-up":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="m3 17 6-6 4 4 8-8" />
//           <path d="M14 7h7v7" />
//         </svg>
//       );

//     case "sparkle":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="m12 3-1.5 4.5L6 9l4.5 1.5L12 15l1.5-4.5L18 9l-4.5-1.5Z" />
//           <path d="m19 15-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7Z" />
//         </svg>
//       );

//     case "menu":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M4 6h16M4 12h16M4 18h16" />
//         </svg>
//       );

//     case "chart":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M3 3v18h18" />
//           <path d="M7 15v3M11 10v8M15 13v5M19 8v10" />
//         </svg>
//       );

//     case "logout":
//       return (
//         <svg className={className} viewBox="0 0 24 24" {...common}>
//           <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
//           <path d="m16 17 5-5-5-5" />
//           <path d="M21 12H9" />
//         </svg>
//       );

//     default:
//       return null;
//   }
// }

// // ============================================
// // SIDEBAR
// // ============================================

// function SidebarContent({ onNavigate }) {
//   const items = [
//     { label: "Dashboard", icon: "chart" },
//     { label: "Products", icon: "package", active: true },
//     { label: "Media", icon: "image" },
//     { label: "Activity", icon: "sparkle" },
//     { label: "Reports", icon: "trend-up" },
//   ];

//   return (
//     <div className="flex h-full flex-col">

//       {/* BRAND */}

//       <div className="flex items-center gap-3 px-2">

//         <div className="grid h-9 w-9 place-items-center rounded-full bg-[#F5EFE3] text-[#B8955B]">
//           <Icon name="sparkle" className="h-4 w-4" />
//         </div>

//         <div className="flex flex-col leading-none">
//           <span className="font-serif text-[15px] font-semibold tracking-[0.02em] text-neutral-950">
//             Khaas
//           </span>
//           <span className="mt-1 text-[7px] font-medium uppercase tracking-[0.4em] text-neutral-500">
//             Catalog OS
//           </span>
//         </div>

//       </div>

//       {/* SECTION LABEL */}

//       <p className="mt-8 px-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-neutral-400">
//         Menu
//       </p>

//       {/* NAV */}

//       <nav className="mt-3 flex-1 space-y-1">
//         {items.map((item) => (
//           <button
//             key={item.label}
//             type="button"
//             onClick={onNavigate}
//             className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
//               item.active
//                 ? "bg-neutral-950 text-white"
//                 : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
//             }`}
//           >
//             <Icon name={item.icon} className="h-4 w-4" />
//             {item.label}
//           </button>
//         ))}
//       </nav>

//       {/* FOOTER — ADMIN PROFILE */}

//       <div className="border-t border-neutral-200 pt-4">
//         <div className="flex items-center gap-3 rounded-xl bg-[#F8F5EF] p-2.5">
//           <div className="grid h-9 w-9 place-items-center rounded-full bg-neutral-950 text-sm font-semibold text-white">
//             N
//           </div>

//           <div className="min-w-0 flex-1">
//             <p className="truncate text-sm font-medium text-neutral-900">
//               Nina
//             </p>
//             <p className="truncate text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B8955B]">
//               Admin
//             </p>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// }

// // ============================================
// // STAT CARD
// // ============================================

// function StatCard({ icon, label, value, hint }) {
//   return (
//     <div className="rounded-2xl border border-neutral-200 bg-white p-5 transition-colors duration-200 hover:border-[#B8955B]/40">

//       <div className="flex items-center justify-between">

//         <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
//           {label}
//         </span>

//         <div className="grid h-9 w-9 place-items-center rounded-full bg-[#F5EFE3] text-[#B8955B]">
//           <Icon name={icon} className="h-4 w-4" />
//         </div>

//       </div>

//       <p className="mt-4 font-serif text-3xl font-medium tracking-tight text-neutral-950">
//         {value}
//       </p>

//       <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">
//         {hint}
//       </p>

//     </div>
//   );
// }

// // ============================================
// // FORM FIELD
// // ============================================

// function Field({ label, children, className = "" }) {
//   return (
//     <label className={`block ${className}`}>
//       <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-700">
//         {label}
//       </span>

//       {children}
//     </label>
//   );
// }

// // ============================================
// // MAIN PRODUCTS PAGE
// // ============================================

// export default function ProductsPage() {
//   const [products, setProducts] = useState([]);
//   const [form, setForm] = useState(initialForm);

//   const [selectedImages, setSelectedImages] = useState([]);
//   const [previewUrls, setPreviewUrls] = useState([]);
//   const [existingImages, setExistingImages] = useState([]);
//   const [imagesToRemove, setImagesToRemove] = useState([]);

//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(true);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const [search, setSearch] = useState("");
//   const [categoryFilter, setCategoryFilter] = useState("all");
//   const [genderFilter, setGenderFilter] = useState("all");
//   const [dragActive, setDragActive] = useState(false);

//   const [formOpen, setFormOpen] = useState(false);
//   const [formMounted, setFormMounted] = useState(false);
//   const [formVisible, setFormVisible] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const isEditing = Boolean(editingId);

//   const fieldClass =
//     "w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 hover:border-neutral-300 focus:border-[#B8955B] focus:ring-4 focus:ring-[#B8955B]/15";

//   // ============================================
//   // IMAGE PREVIEWS
//   // ============================================

//   useEffect(() => {
//     const urls = selectedImages.map((file) =>
//       URL.createObjectURL(file)
//     );

//     setPreviewUrls(urls);

//     return () => {
//       urls.forEach((url) => URL.revokeObjectURL(url));
//     };
//   }, [selectedImages]);

//   // ============================================
//   // FETCH PRODUCTS
//   // ============================================

//   const fetchProducts = async () => {
//     try {
//       setFetching(true);
//       setError("");

//       const response = await fetch("/api/products");
//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Failed to fetch products");
//       }

//       setProducts(data.products || []);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setFetching(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // ============================================
//   // FORM DRAWER ANIMATION
//   // ============================================

//   useEffect(() => {
//     if (formOpen) {
//       setFormMounted(true);

//       const id = requestAnimationFrame(() =>
//         setFormVisible(true)
//       );

//       return () => cancelAnimationFrame(id);
//     }

//     setFormVisible(false);

//     const t = setTimeout(() => setFormMounted(false), 300);

//     return () => clearTimeout(t);
//   }, [formOpen]);

//   // ============================================
//   // BODY SCROLL
//   // ============================================

//   useEffect(() => {
//     document.body.style.overflow = formOpen ? "hidden" : "";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [formOpen]);

//   // ============================================
//   // ESCAPE KEY
//   // ============================================

//   useEffect(() => {
//     if (!formOpen) return;

//     const onKey = (e) => {
//       if (e.key === "Escape") setFormOpen(false);
//     };

//     window.addEventListener("keydown", onKey);

//     return () => window.removeEventListener("keydown", onKey);
//   }, [formOpen]);

//   // ============================================
//   // FORM CHANGE HANDLER
//   // ============================================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // ============================================
//   // PRODUCT NAME AND SLUG
//   // ============================================

//   const handleNameChange = (e) => {
//     const name = e.target.value;

//     setForm((prev) => ({
//       ...prev,
//       name,
//       slug: prev.slug
//         ? prev.slug
//         : name
//             .toLowerCase()
//             .trim()
//             .replace(/[^a-z0-9]+/g, "-")
//             .replace(/^-|-$/g, ""),
//     }));
//   };

//   // ============================================
//   // IMAGE VALIDATION AND ADDITION
//   // ============================================

//   const addImages = (files) => {
//     if (!files.length) return;

//     let hasInvalid = false;

//     const validFiles = files.filter((file) => {
//       if (!file.type.startsWith("image/")) {
//         setError(`${file.name} is not a valid image`);
//         hasInvalid = true;
//         return false;
//       }

//       if (file.size > 10 * 1024 * 1024) {
//         setError(`${file.name} exceeds the 10MB limit`);
//         hasInvalid = true;
//         return false;
//       }

//       return true;
//     });

//     if (
//       existingImages.length +
//         selectedImages.length +
//         validFiles.length >
//       10
//     ) {
//       setError("Maximum 10 product images are allowed");
//       return;
//     }

//     if (validFiles.length > 0) {
//       setSelectedImages((prev) => [...prev, ...validFiles]);
//     }

//     if (!hasInvalid) setError("");
//   };

//   const handleImageChange = (e) => {
//     const files = Array.from(e.target.files || []);

//     addImages(files);

//     e.target.value = "";
//   };

//   // ============================================
//   // IMAGE DROP
//   // ============================================

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setDragActive(false);

//     const files = Array.from(e.dataTransfer.files || []);

//     addImages(files);
//   };

//   // ============================================
//   // REMOVE SELECTED IMAGE
//   // ============================================

//   const removeSelectedImage = (index) => {
//     setSelectedImages((prev) =>
//       prev.filter((_, i) => i !== index)
//     );
//   };

//   // ============================================
//   // REMOVE EXISTING IMAGE
//   // ============================================

//   const removeExistingImage = (publicId) => {
//     setExistingImages((prev) =>
//       prev.filter((image) => image.publicId !== publicId)
//     );

//     setImagesToRemove((prev) => [...prev, publicId]);
//   };

//   // ============================================
//   // CREATE / UPDATE PRODUCT
//   // ============================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setLoading(true);
//       setError("");
//       setSuccess("");

//       const editing = Boolean(editingId);

//       const price = Number(form.price);

//       if (
//         form.price === "" ||
//         !Number.isFinite(price) ||
//         price < 0
//       ) {
//         throw new Error("Please enter a valid product price");
//       }

//       if (
//         existingImages.length + selectedImages.length >
//         10
//       ) {
//         throw new Error("Maximum 10 product images are allowed");
//       }

//       const formData = new FormData();

//       Object.entries(form).forEach(([key, value]) => {
//         formData.append(key, value);
//       });

//       formData.set("price", String(price));

//       selectedImages.forEach((file) => {
//         formData.append("images", file);
//       });

//       if (editing) {
//         formData.append(
//           "removeImagePublicIds",
//           JSON.stringify(imagesToRemove)
//         );
//       }

//       const url = editing
//         ? `/api/products/${editingId}`
//         : "/api/products";

//       const response = await fetch(url, {
//         method: editing ? "PUT" : "POST",
//         body: formData,
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Operation failed");
//       }

//       setSuccess(
//         editing
//           ? "Product updated successfully!"
//           : "Product created successfully!"
//       );

//       setFormOpen(false);

//       resetForm();

//       await fetchProducts();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ============================================
//   // RESET FORM
//   // ============================================

//   const resetForm = () => {
//     setForm(initialForm);
//     setEditingId(null);
//     setSelectedImages([]);
//     setExistingImages([]);
//     setImagesToRemove([]);
//     setDragActive(false);
//   };

//   // ============================================
//   // ADD NEW PRODUCT
//   // ============================================

//   const handleAddNew = () => {
//     resetForm();
//     setError("");
//     setSuccess("");
//     setFormOpen(true);
//   };

//   // ============================================
//   // EDIT PRODUCT
//   // ============================================

//   const handleEdit = (product) => {
//     setEditingId(product._id);

//     setForm({
//       name: product.name || "",
//       slug: product.slug || "",
//       brand: product.brand || "",
//       category: product.category || "",
//       gender: product.gender || "",
//       price: product.price ?? "",
//       shortDescription: product.shortDescription || "",
//       fullDescription: product.fullDescription || "",
//     });

//     setSelectedImages([]);
//     setExistingImages(product.images || []);
//     setImagesToRemove([]);

//     setError("");
//     setSuccess("");
//     setFormOpen(true);
//   };

//   // ============================================
//   // DELETE PRODUCT
//   // ============================================

//   const handleDelete = async (id) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to delete this product?"
//     );

//     if (!confirmed) return;

//     try {
//       setError("");
//       setSuccess("");

//       const response = await fetch(`/api/products/${id}`, {
//         method: "DELETE",
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Delete failed");
//       }

//       setSuccess("Product deleted successfully!");

//       if (editingId === id) resetForm();

//       await fetchProducts();
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   // ============================================
//   // DASHBOARD STATISTICS
//   // ============================================

//   const stats = useMemo(() => {
//     const brands = new Set(
//       products.map((p) => p.brand).filter(Boolean)
//     );

//     const categories = new Set(
//       products.map((p) => p.category).filter(Boolean)
//     );

//     const images = products.reduce(
//       (total, p) => total + (p.images?.length || 0),
//       0
//     );

//     return {
//       total: products.length,
//       images,
//       brands: brands.size,
//       categories: categories.size,
//     };
//   }, [products]);

//   // ============================================
//   // CATEGORY FILTER OPTIONS
//   // ============================================

//   const categories = useMemo(
//     () =>
//       Array.from(
//         new Set(products.map((p) => p.category).filter(Boolean))
//       ),
//     [products]
//   );

//   // ============================================
//   // FILTER PRODUCTS
//   // ============================================

//   const filteredProducts = useMemo(() => {
//     return products.filter((p) => {
//       const q = search.trim().toLowerCase();

//       const matchesSearch =
//         !q ||
//         p.name?.toLowerCase().includes(q) ||
//         p.brand?.toLowerCase().includes(q) ||
//         p.slug?.toLowerCase().includes(q) ||
//         p.shortDescription?.toLowerCase().includes(q);

//       const matchesCategory =
//         categoryFilter === "all" ||
//         p.category === categoryFilter;

//       const matchesGender =
//         genderFilter === "all" ||
//         p.gender === genderFilter;

//       return (
//         matchesSearch &&
//         matchesCategory &&
//         matchesGender
//       );
//     });
//   }, [products, search, categoryFilter, genderFilter]);

//   const imageCount =
//     existingImages.length + selectedImages.length;

//   // ============================================
//   // MAIN JSX
//   // ============================================

//   return (
//     <div className="min-h-screen bg-[#F8F5EF] text-neutral-900">

//       {/* DESKTOP SIDEBAR */}

//       <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-neutral-200 bg-white p-5 lg:block">
//         <SidebarContent />
//       </aside>

//       {/* MOBILE SIDEBAR */}

//       {sidebarOpen && (
//         <div className="fixed inset-0 z-50 lg:hidden">
//           <div
//             className="absolute inset-0 bg-neutral-950/30"
//             onClick={() => setSidebarOpen(false)}
//           />

//           <aside className="absolute inset-y-0 left-0 w-64 bg-white p-5 shadow-xl">
//             <SidebarContent
//               onNavigate={() => setSidebarOpen(false)}
//             />
//           </aside>
//         </div>
//       )}

//       {/* MAIN AREA */}

//       <div className="lg:pl-64">

//         {/* ADMIN NAVBAR */}

//         <AdminNavbar
//           onMenuClick={() => setSidebarOpen(true)}
//         />

//         <main className="px-5 py-10 sm:px-6 lg:px-8 lg:py-12">

//           {/* PAGE HEADER */}

//           <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

//             <div>

//               <div className="mb-4 flex items-center gap-3">
//                 <span className="h-px w-8 bg-[#B8955B]" />
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#B8955B] sm:text-[11px]">
//                   Catalog Management
//                 </p>
//               </div>

//               <h1 className="font-serif text-[clamp(1.9rem,3.2vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.02em] text-neutral-950">

//                 Products

//               </h1>

//               <p className="mt-2 text-sm font-light leading-7 text-neutral-500">
//                 {stats.total}{" "}
//                 {stats.total === 1 ? "product" : "products"} in your catalog
//               </p>

//             </div>

//             <div className="flex items-center gap-2">

//               <button
//                 type="button"
//                 onClick={fetchProducts}
//                 className="inline-flex h-11 items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-700 transition-colors duration-200 hover:border-neutral-300"
//               >
//                 <Icon name="refresh" className="h-4 w-4" />
//                 <span className="hidden sm:inline">Refresh</span>
//               </button>

//               <button
//                 type="button"
//                 onClick={handleAddNew}
//                 className="inline-flex h-11 items-center gap-2 rounded-full bg-neutral-950 px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#B8955B]"
//               >
//                 <Icon name="plus" className="h-4 w-4" />
//                 Add product
//               </button>

//             </div>

//           </div>

//           {/* ALERTS */}

//           {(error || success) && (
//             <div className="mt-8 space-y-3">

//               {error && (
//                 <div
//                   role="alert"
//                   className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
//                 >
//                   <Icon
//                     name="alert"
//                     className="mt-0.5 h-4 w-4 shrink-0"
//                   />

//                   <span>{error}</span>
//                 </div>
//               )}

//               {success && (
//                 <div
//                   role="status"
//                   className="flex items-start gap-3 rounded-xl border border-[#B8955B]/30 bg-[#F5EFE3] px-4 py-3 text-sm text-neutral-700"
//                 >
//                   <Icon
//                     name="check"
//                     className="mt-0.5 h-4 w-4 shrink-0 text-[#B8955B]"
//                   />

//                   <span>{success}</span>
//                 </div>
//               )}

//             </div>
//           )}

//           {/* STATS */}

//           <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

//             <StatCard
//               icon="package"
//               label="Products"
//               value={stats.total}
//               hint="Total catalog records"
//             />

//             <StatCard
//               icon="image"
//               label="Images"
//               value={stats.images}
//               hint="Uploaded media"
//             />

//             <StatCard
//               icon="tag"
//               label="Brands"
//               value={stats.brands}
//               hint="Unique brand names"
//             />

//             <StatCard
//               icon="users"
//               label="Categories"
//               value={stats.categories}
//               hint="Active product groups"
//             />

//           </div>

//           {/* PRODUCT LIBRARY */}

//           <section className="mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white">

//             {/* SEARCH AND FILTERS */}

//             <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 p-4">

//               <div className="relative min-w-[200px] flex-1">

//                 <Icon
//                   name="search"
//                   className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
//                 />

//                 <input
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Search products, brands, slugs..."
//                   className="w-full rounded-xl border border-neutral-200 bg-neutral-50 py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#B8955B] focus:bg-white focus:ring-4 focus:ring-[#B8955B]/15"
//                 />

//               </div>

//               <select
//                 value={categoryFilter}
//                 onChange={(e) =>
//                   setCategoryFilter(e.target.value)
//                 }
//                 aria-label="Filter by category"
//                 className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B8955B] focus:bg-white focus:ring-4 focus:ring-[#B8955B]/15"
//               >
//                 <option value="all">All categories</option>

//                 {categories.map((category) => (
//                   <option key={category} value={category}>
//                     {category}
//                   </option>
//                 ))}

//               </select>

//               <select
//                 value={genderFilter}
//                 onChange={(e) =>
//                   setGenderFilter(e.target.value)
//                 }
//                 aria-label="Filter by gender"
//                 className="rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B8955B] focus:bg-white focus:ring-4 focus:ring-[#B8955B]/15"
//               >
//                 <option value="all">All genders</option>
//                 <option value="Men">Men</option>
//                 <option value="Women">Women</option>
//                 <option value="Unisex">Unisex</option>
//               </select>

//             </div>

//             {/* PRODUCTS */}

//             <div className="p-4 sm:p-6">

//               {fetching ? (
//                 <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

//                   {Array.from({ length: 6 }).map((_, index) => (
//                     <div
//                       key={index}
//                       className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
//                     >
//                       <div className="aspect-[4/3] animate-pulse bg-[#F5EFE3]" />

//                       <div className="space-y-2.5 p-4">
//                         <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-100" />
//                         <div className="h-3 w-1/3 animate-pulse rounded bg-neutral-100" />
//                         <div className="h-3 w-full animate-pulse rounded bg-neutral-100" />
//                       </div>
//                     </div>
//                   ))}

//                 </div>
//               ) : filteredProducts.length === 0 ? (

//                 <div className="flex flex-col items-center justify-center py-16 text-center">

//                   <div className="grid h-14 w-14 place-items-center rounded-full bg-[#F5EFE3] text-[#B8955B]">
//                     <Icon name="package" className="h-5 w-5" />
//                   </div>

//                   <h3 className="mt-5 font-serif text-lg font-medium text-neutral-950">
//                     {products.length === 0
//                       ? "No products yet"
//                       : "No products match your filters"}
//                   </h3>

//                   <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
//                     {products.length === 0
//                       ? "Add your first product to start building the catalog."
//                       : "Try adjusting your search or filter criteria."}
//                   </p>

//                   {products.length === 0 && (
//                     <button
//                       type="button"
//                       onClick={handleAddNew}
//                       className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-neutral-950 px-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#B8955B]"
//                     >
//                       <Icon name="plus" className="h-4 w-4" />
//                       Add product
//                     </button>
//                   )}

//                 </div>
//               ) : (

//                 <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

//                   {filteredProducts.map((product) => {

//                     const image =
//                       product.mainImage ||
//                       product.images?.[0]?.url;

//                     return (
//                       <article
//                         key={product._id}
//                         className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-colors duration-200 hover:border-[#B8955B]/40"
//                       >

//                         {/* IMAGE */}

//                         <div className="relative aspect-[4/3] overflow-hidden bg-[#F5EFE3]">

//                           {image ? (
//                             <img
//                               src={image}
//                               alt={product.name}
//                               className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                             />
//                           ) : (
//                             <div className="grid h-full place-items-center text-neutral-300">
//                               <Icon name="image" className="h-8 w-8" />
//                             </div>
//                           )}

//                           <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
//                             <span className="rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-neutral-700 backdrop-blur">
//                               {product.category || "Uncategorized"}
//                             </span>

//                             <span className="rounded-full bg-neutral-950/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
//                               {product.gender || "Unisex"}
//                             </span>
//                           </div>

//                         </div>

//                         {/* DETAILS */}

//                         <div className="flex flex-1 flex-col p-5">

//                           <div className="min-w-0">
//                             <h3 className="truncate font-serif text-[15px] font-medium text-neutral-950">
//                               {product.name}
//                             </h3>

//                             <p className="mt-1 truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8955B]">
//                               {product.brand}
//                             </p>
//                           </div>

//                           <div className="mt-3">
//                             <p className="text-[15px] font-medium text-neutral-950">
//                               {product.price !== undefined &&
//                               product.price !== null
//                                 ? `Rs. ${Number(
//                                     product.price
//                                   ).toLocaleString("en-PK")}`
//                                 : "Price not set"}
//                             </p>
//                           </div>

//                           <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-neutral-500">
//                             {product.shortDescription}
//                           </p>

//                           <div className="mt-auto flex items-center justify-between border-t border-neutral-200 pt-4">

//                             <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
//                               {product.images?.length || 0} images
//                             </span>

//                             <div className="flex items-center gap-1">

//                               <button
//                                 type="button"
//                                 onClick={() => handleEdit(product)}
//                                 aria-label={`Edit ${product.name}`}
//                                 className="grid h-9 w-9 place-items-center rounded-full text-neutral-500 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-950"
//                               >
//                                 <Icon
//                                   name="edit"
//                                   className="h-4 w-4"
//                                 />
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   handleDelete(product._id)
//                                 }
//                                 aria-label={`Delete ${product.name}`}
//                                 className="grid h-9 w-9 place-items-center rounded-full text-neutral-500 transition-colors duration-200 hover:bg-red-50 hover:text-red-600"
//                               >
//                                 <Icon
//                                   name="trash"
//                                   className="h-4 w-4"
//                                 />
//                               </button>

//                             </div>

//                           </div>

//                         </div>

//                       </article>
//                     );
//                   })}

//                 </div>
//               )}

//             </div>
//           </section>
//         </main>
//       </div>

//       {/* ====================================== */}
//       {/* PRODUCT FORM DRAWER */}
//       {/* ====================================== */}

//       {formMounted && (
//         <div className="fixed inset-0 z-50">

//           <div
//             className={`absolute inset-0 bg-neutral-950/30 transition-opacity duration-300 ${
//               formVisible ? "opacity-100" : "opacity-0"
//             }`}
//             onClick={() => setFormOpen(false)}
//           />

//           <aside
//             className={`absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
//               formVisible
//                 ? "translate-x-0"
//                 : "translate-x-full"
//             }`}
//           >

//             {/* DRAWER HEADER */}

//             <header className="flex items-start justify-between gap-4 border-b border-neutral-200 px-6 py-5">

//               <div>

//                 <div className="mb-2 flex items-center gap-2.5">
//                   <span className="h-px w-6 bg-[#B8955B]" />
//                   <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B8955B]">
//                     {isEditing ? "Editing product" : "New product"}
//                   </p>
//                 </div>

//                 <h2 className="font-serif text-xl font-medium tracking-[-0.01em] text-neutral-950">
//                   {isEditing
//                     ? "Update product"
//                     : "Add new product"}
//                 </h2>

//               </div>

//               <button
//                 type="button"
//                 onClick={() => setFormOpen(false)}
//                 aria-label="Close"
//                 className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-neutral-400 transition-colors duration-200 hover:bg-neutral-100 hover:text-neutral-700"
//               >
//                 <Icon name="x" className="h-4 w-4" />
//               </button>

//             </header>

//             {/* FORM */}

//             <form
//               onSubmit={handleSubmit}
//               className="flex flex-1 flex-col overflow-hidden"
//             >
//               <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">

//                 {/* PRODUCT NAME AND SLUG */}

//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//                   <Field label="Product name">
//                     <input
//                       name="name"
//                       value={form.name}
//                       onChange={handleNameChange}
//                       placeholder="e.g. Oud Royale"
//                       required
//                       className={fieldClass}
//                     />
//                   </Field>

//                   <Field label="Slug">
//                     <input
//                       name="slug"
//                       value={form.slug}
//                       onChange={handleChange}
//                       placeholder="oud-royale"
//                       required
//                       className={fieldClass}
//                     />
//                   </Field>

//                 </div>

//                 {/* BRAND AND CATEGORY */}

//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//                   <Field label="Brand">
//                     <input
//                       name="brand"
//                       value={form.brand}
//                       onChange={handleChange}
//                       placeholder="Khaas Fragrance"
//                       required
//                       className={fieldClass}
//                     />
//                   </Field>

//                   <Field label="Category">
//                     <input
//                       name="category"
//                       value={form.category}
//                       onChange={handleChange}
//                       placeholder="Eau de Parfum"
//                       required
//                       className={fieldClass}
//                     />
//                   </Field>

//                 </div>

//                 {/* GENDER AND SHORT DESCRIPTION */}

//                 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

//                   <Field label="Gender">
//                     <select
//                       name="gender"
//                       value={form.gender}
//                       onChange={handleChange}
//                       required
//                       className={fieldClass}
//                     >
//                       <option value="">Select gender</option>
//                       <option value="Men">Men</option>
//                       <option value="Women">Women</option>
//                       <option value="Unisex">Unisex</option>
//                     </select>
//                   </Field>

//                   <Field label="Short description">
//                     <input
//                       name="shortDescription"
//                       value={form.shortDescription}
//                       onChange={handleChange}
//                       placeholder="One-line summary"
//                       required
//                       className={fieldClass}
//                     />
//                   </Field>

//                 </div>

//                 {/* REGULAR PRICE */}

//                 <Field label="Regular Price (PKR)">
//                   <div className="relative">

//                     <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-neutral-500">
//                       Rs.
//                     </span>

//                     <input
//                       type="number"
//                       name="price"
//                       value={form.price}
//                       onChange={handleChange}
//                       placeholder="4500"
//                       min="0"
//                       step="1"
//                       required
//                       className={`${fieldClass} pl-11`}
//                     />

//                   </div>

//                   <p className="mt-1.5 text-[11px] text-neutral-400">
//                     Enter the product selling price in Pakistani Rupees.
//                   </p>
//                 </Field>

//                 {/* FULL DESCRIPTION */}

//                 <Field label="Full description">
//                   <textarea
//                     name="fullDescription"
//                     value={form.fullDescription}
//                     onChange={handleChange}
//                     placeholder="Write a detailed product description..."
//                     rows={4}
//                     required
//                     className={`${fieldClass} min-h-[110px] resize-y`}
//                   />
//                 </Field>

//                 {/* PRODUCT IMAGES */}

//                 <div>

//                   <div className="mb-3 flex items-center justify-between">

//                     <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-700">
//                       Product images
//                     </h3>

//                     <span className="text-[11px] font-medium text-[#B8955B]">
//                       {imageCount}/10
//                     </span>

//                   </div>

//                   <label
//                     onDragOver={(e) => {
//                       e.preventDefault();
//                       setDragActive(true);
//                     }}
//                     onDragLeave={() => setDragActive(false)}
//                     onDrop={handleDrop}
//                     className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition ${
//                       dragActive
//                         ? "border-[#B8955B] bg-[#F5EFE3]"
//                         : "border-neutral-200 bg-neutral-50 hover:border-[#B8955B]/50 hover:bg-[#F5EFE3]/50"
//                     }`}
//                   >
//                     <input
//                       type="file"
//                       accept="image/*"
//                       multiple
//                       onChange={handleImageChange}
//                       className="sr-only"
//                     />

//                     <div className="grid h-11 w-11 place-items-center rounded-full bg-white text-[#B8955B] shadow-sm ring-1 ring-neutral-200">
//                       <Icon
//                         name="upload"
//                         className="h-4 w-4"
//                       />
//                     </div>

//                     <p className="mt-4 text-sm font-medium text-neutral-700">
//                       Drop images here or click to upload
//                     </p>

//                     <p className="mt-1 text-[11px] text-neutral-500">
//                       PNG, JPG, WEBP · up to 10MB each
//                     </p>

//                   </label>

//                 </div>

//                 {/* EXISTING IMAGES */}

//                 {existingImages.length > 0 && (
//                   <div>

//                     <div className="mb-3 flex items-center justify-between">
//                       <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-700">
//                         Existing images
//                       </h3>

//                       <span className="text-[11px] font-medium text-neutral-400">
//                         {existingImages.length} saved
//                       </span>
//                     </div>

//                     <div className="grid grid-cols-3 gap-3">

//                       {existingImages.map((image) => (
//                         <div
//                           key={image.publicId}
//                           className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-[#F5EFE3]"
//                         >
//                           <img
//                             src={image.url}
//                             alt="Product"
//                             className="h-24 w-full object-cover"
//                           />

//                           <button
//                             type="button"
//                             aria-label="Remove existing image"
//                             onClick={() =>
//                               removeExistingImage(image.publicId)
//                             }
//                             className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-neutral-950/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-red-600"
//                           >
//                             <Icon
//                               name="x"
//                               className="h-3.5 w-3.5"
//                             />
//                           </button>
//                         </div>
//                       ))}

//                     </div>

//                   </div>
//                 )}

//                 {/* NEW IMAGE PREVIEWS */}

//                 {previewUrls.length > 0 && (
//                   <div>

//                     <div className="mb-3 flex items-center justify-between">
//                       <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-700">
//                         New image previews
//                       </h3>

//                       <span className="text-[11px] font-medium text-[#B8955B]">
//                         {previewUrls.length} ready
//                       </span>
//                     </div>

//                     <div className="grid grid-cols-3 gap-3">

//                       {previewUrls.map((url, index) => (
//                         <div
//                           key={url}
//                           className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-[#F5EFE3]"
//                         >
//                           <img
//                             src={url}
//                             alt="New product preview"
//                             className="h-24 w-full object-cover"
//                           />

//                           <button
//                             type="button"
//                             aria-label="Remove selected image"
//                             onClick={() =>
//                               removeSelectedImage(index)
//                             }
//                             className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-neutral-950/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-red-600"
//                           >
//                             <Icon
//                               name="x"
//                               className="h-3.5 w-3.5"
//                             />
//                           </button>
//                         </div>
//                       ))}

//                     </div>

//                   </div>
//                 )}

//               </div>

//               {/* DRAWER FOOTER */}

//               <footer className="flex items-center gap-3 border-t border-neutral-200 bg-[#F8F5EF] px-6 py-4">

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-neutral-950 px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-[#B8955B] disabled:cursor-not-allowed disabled:opacity-50"
//                 >
//                   {loading ? (
//                     "Please wait..."
//                   ) : (
//                     <>
//                       <Icon
//                         name={isEditing ? "check" : "plus"}
//                         className="h-4 w-4"
//                       />

//                       {isEditing
//                         ? "Update product"
//                         : "Add product"}
//                     </>
//                   )}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => setFormOpen(false)}
//                   className="inline-flex h-11 items-center justify-center rounded-full border border-neutral-200 bg-white px-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-700 transition-colors duration-200 hover:border-neutral-300"
//                 >
//                   Cancel
//                 </button>

//               </footer>

//             </form>
//           </aside>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useMemo, useState } from "react";

// ============================================
// INITIAL FORM
// ============================================

const initialForm = {
  name: "",
  slug: "",
  brand: "",
  category: "",
  gender: "",
  price: "",
  shortDescription: "",
  fullDescription: "",
};

// ============================================
// ICON COMPONENT
// ============================================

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
    default:
      return null;
  }
}

// ============================================
// STAT CARD
// ============================================

function StatCard({ icon, label, value, hint }) {
  return (
    <div className="rounded-xl border border-[#E5E0D8] bg-white p-5 transition-colors duration-200 hover:border-[#C9C3B8]">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6F6C66]">
          {label}
        </span>

        <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#F3F1ED] text-[#1A1A1A]">
          <Icon name={icon} className="h-4 w-4" />
        </div>
      </div>

      <p className="mt-4 text-3xl font-semibold tracking-tight text-[#1A1A1A]">
        {value}
      </p>

      <p className="mt-1 text-[12px] leading-relaxed text-[#6F6C66]">{hint}</p>
    </div>
  );
}

// ============================================
// FORM FIELD
// ============================================

function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3A3835]">
        {label}
      </span>

      {children}
    </label>
  );
}

// ============================================
// MAIN PRODUCTS PAGE
// ============================================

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

  const isEditing = Boolean(editingId);

  const fieldClass =
    "w-full rounded-lg border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#9E9A93] hover:border-[#C9C3B8] focus:border-[#1A1A1A] focus:ring-4 focus:ring-[#1A1A1A]/10";

  // ============================================
  // IMAGE PREVIEWS
  // ============================================
  useEffect(() => {
    const urls = selectedImages.map((file) => URL.createObjectURL(file));
    setPreviewUrls(urls);
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [selectedImages]);

  // ============================================
  // FETCH PRODUCTS
  // ============================================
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

  // ============================================
  // FORM DRAWER ANIMATION
  // ============================================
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

  // ============================================
  // BODY SCROLL
  // ============================================
  useEffect(() => {
    document.body.style.overflow = formOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [formOpen]);

  // ============================================
  // ESCAPE KEY
  // ============================================
  useEffect(() => {
    if (!formOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setFormOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [formOpen]);

  // ============================================
  // FORM CHANGE HANDLER
  // ============================================
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ============================================
  // PRODUCT NAME AND SLUG
  // ============================================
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

  // ============================================
  // IMAGE VALIDATION AND ADDITION
  // ============================================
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
      existingImages.length + selectedImages.length + validFiles.length >
      10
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

  // ============================================
  // IMAGE DROP
  // ============================================
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files || []);
    addImages(files);
  };

  // ============================================
  // REMOVE SELECTED IMAGE
  // ============================================
  const removeSelectedImage = (index) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ============================================
  // REMOVE EXISTING IMAGE
  // ============================================
  const removeExistingImage = (publicId) => {
    setExistingImages((prev) =>
      prev.filter((image) => image.publicId !== publicId)
    );
    setImagesToRemove((prev) => [...prev, publicId]);
  };

  // ============================================
  // CREATE / UPDATE PRODUCT
  // ============================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const editing = Boolean(editingId);
      const price = Number(form.price);

      if (form.price === "" || !Number.isFinite(price) || price < 0) {
        throw new Error("Please enter a valid product price");
      }

      if (existingImages.length + selectedImages.length > 10) {
        throw new Error("Maximum 10 product images are allowed");
      }

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      formData.set("price", String(price));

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
      resetForm();
      await fetchProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // RESET FORM
  // ============================================
  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setSelectedImages([]);
    setExistingImages([]);
    setImagesToRemove([]);
    setDragActive(false);
  };

  // ============================================
  // ADD NEW PRODUCT
  // ============================================
  const handleAddNew = () => {
    resetForm();
    setError("");
    setSuccess("");
    setFormOpen(true);
  };

  // ============================================
  // EDIT PRODUCT
  // ============================================
  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      slug: product.slug || "",
      brand: product.brand || "",
      category: product.category || "",
      gender: product.gender || "",
      price: product.price ?? "",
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

  // ============================================
  // DELETE PRODUCT
  // ============================================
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

  // ============================================
  // DASHBOARD STATISTICS
  // ============================================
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

  // ============================================
  // CATEGORY FILTER OPTIONS
  // ============================================
  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category).filter(Boolean))),
    [products]
  );

  // ============================================
  // FILTER PRODUCTS
  // ============================================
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

  // ============================================
  // MAIN JSX
  // ============================================
  return (
    <div className="min-h-screen bg-[#F3F1ED] text-[#1A1A1A]">
      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* PAGE HEADER */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[clamp(1.75rem,3.2vw,2.25rem)] font-semibold leading-tight tracking-[-0.025em] text-[#1A1A1A]">
              Products
            </h1>

            <p className="mt-2 text-[14px] leading-6 text-[#6F6C66]">
              {stats.total} {stats.total === 1 ? "product" : "products"} in
              your catalog
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchProducts}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#E5E0D8] bg-white px-4 text-[12px] font-medium text-[#1A1A1A] transition-colors duration-200 hover:bg-[#FAF9F7] sm:px-5"
            >
              <Icon name="refresh" className="h-4 w-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleAddNew}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1A1A1A] px-4 text-[12px] font-medium text-white transition-colors duration-200 hover:bg-[#333333] sm:px-5"
            >
              <Icon name="plus" className="h-4 w-4" />
              Add product
            </button>
          </div>
        </div>

        {/* ALERTS */}
        {(error || success) && (
          <div className="mt-8 space-y-3">
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-lg border border-[#E5E0D8] bg-[#FAF9F7] px-4 py-3 text-sm text-[#1A1A1A]"
              >
                <Icon
                  name="check"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1A1A1A]"
                />
                <span>{success}</span>
              </div>
            )}
          </div>
        )}

        {/* STATS */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* PRODUCT LIBRARY */}
        <section className="mt-8 overflow-hidden rounded-xl border border-[#E5E0D8] bg-white">
          {/* SEARCH AND FILTERS */}
          <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E0D8] p-4">
            <div className="relative min-w-[200px] flex-1">
              <Icon
                name="search"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8680]"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, brands, slugs..."
                className="w-full rounded-lg border border-[#E5E0D8] bg-[#FAF9F7] py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-[#9E9A93] focus:border-[#1A1A1A] focus:bg-white focus:ring-4 focus:ring-[#1A1A1A]/10"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
              className="rounded-lg border border-[#E5E0D8] bg-[#FAF9F7] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#1A1A1A] focus:bg-white focus:ring-4 focus:ring-[#1A1A1A]/10"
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
              className="rounded-lg border border-[#E5E0D8] bg-[#FAF9F7] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#1A1A1A] focus:bg-white focus:ring-4 focus:ring-[#1A1A1A]/10"
            >
              <option value="all">All genders</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Unisex">Unisex</option>
            </select>
          </div>

          {/* PRODUCTS */}
          <div className="p-4 sm:p-6">
            {fetching ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-xl border border-[#E5E0D8] bg-white"
                  >
                    <div className="aspect-[4/3] animate-pulse bg-[#F3F1ED]" />
                    <div className="space-y-2.5 p-4">
                      <div className="h-4 w-2/3 animate-pulse rounded bg-[#E5E0D8]" />
                      <div className="h-3 w-1/3 animate-pulse rounded bg-[#EFECE6]" />
                      <div className="h-3 w-full animate-pulse rounded bg-[#EFECE6]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-[#F3F1ED] text-[#1A1A1A]">
                  <Icon name="package" className="h-5 w-5" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-[#1A1A1A]">
                  {products.length === 0
                    ? "No products yet"
                    : "No products match your filters"}
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6F6C66]">
                  {products.length === 0
                    ? "Add your first product to start building the catalog."
                    : "Try adjusting your search or filter criteria."}
                </p>

                {products.length === 0 && (
                  <button
                    type="button"
                    onClick={handleAddNew}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-[#1A1A1A] px-6 text-[12px] font-medium text-white transition-colors duration-200 hover:bg-[#333333]"
                  >
                    <Icon name="plus" className="h-4 w-4" />
                    Add product
                  </button>
                )}
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const image = product.mainImage || product.images?.[0]?.url;

                  return (
                    <article
                      key={product._id}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E0D8] bg-white transition-colors duration-200 hover:border-[#C9C3B8]"
                    >
                      {/* IMAGE */}
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F1ED]">
                        {image ? (
                          <img
                            src={image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="grid h-full place-items-center text-[#C9C3B8]">
                            <Icon name="image" className="h-8 w-8" />
                          </div>
                        )}

                        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                          <span className="rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] backdrop-blur">
                            {product.category || "Uncategorized"}
                          </span>

                          <span className="rounded-md bg-[#1F1F1F] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur">
                            {product.gender || "Unisex"}
                          </span>
                        </div>
                      </div>

                      {/* DETAILS */}
                      <div className="flex flex-1 flex-col p-5">
                        <div className="min-w-0">
                          <h3 className="truncate text-[15px] font-semibold text-[#1A1A1A]">
                            {product.name}
                          </h3>

                          <p className="mt-1 truncate text-[11px] font-medium uppercase tracking-[0.14em] text-[#6F6C66]">
                            {product.brand}
                          </p>
                        </div>

                        <div className="mt-3">
                          <p className="text-[15px] font-semibold text-[#1A1A1A]">
                            {product.price !== undefined &&
                            product.price !== null
                              ? `Rs. ${Number(product.price).toLocaleString(
                                  "en-PK"
                                )}`
                              : "Price not set"}
                          </p>
                        </div>

                        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#6F6C66]">
                          {product.shortDescription}
                        </p>

                        <div className="mt-auto flex items-center justify-between border-t border-[#EFECE6] pt-4">
                          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#8A8680]">
                            {product.images?.length || 0} images
                          </span>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleEdit(product)}
                              aria-label={`Edit ${product.name}`}
                              className="grid h-9 w-9 place-items-center rounded-lg text-[#6F6C66] transition-colors duration-200 hover:bg-[#F3F1ED] hover:text-[#1A1A1A]"
                            >
                              <Icon name="edit" className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDelete(product._id)}
                              aria-label={`Delete ${product.name}`}
                              className="grid h-9 w-9 place-items-center rounded-lg text-[#6F6C66] transition-colors duration-200 hover:bg-red-50 hover:text-red-600"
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

      {/* ====================================== */}
      {/* PRODUCT FORM DRAWER */}
      {/* ====================================== */}
      {formMounted && (
        <div className="fixed inset-0 z-50">
          <div
            className={`absolute inset-0 bg-[#1A1A1A]/30 transition-opacity duration-300 ${
              formVisible ? "opacity-100" : "opacity-0"
            }`}
            onClick={() => setFormOpen(false)}
          />

          <aside
            className={`absolute inset-y-0 right-0 flex w-full max-w-xl flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
              formVisible ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* DRAWER HEADER */}
            <header className="flex items-start justify-between gap-4 border-b border-[#E5E0D8] px-6 py-5">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-px w-5 bg-[#B8B2A8]" />
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#6F6C66]">
                    {isEditing ? "Editing product" : "New product"}
                  </p>
                </div>

                <h2 className="text-xl font-semibold tracking-[-0.02em] text-[#1A1A1A]">
                  {isEditing ? "Update product" : "Add new product"}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[#6F6C66] transition-colors duration-200 hover:bg-[#F3F1ED] hover:text-[#1A1A1A]"
              >
                <Icon name="x" className="h-4 w-4" />
              </button>
            </header>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col overflow-hidden"
            >
              <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
                {/* PRODUCT NAME AND SLUG */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Product name">
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleNameChange}
                      placeholder="e.g. Oud Royale"
                      required
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Slug">
                    <input
                      name="slug"
                      value={form.slug}
                      onChange={handleChange}
                      placeholder="oud-royale"
                      required
                      className={fieldClass}
                    />
                  </Field>
                </div>

                {/* BRAND AND CATEGORY */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Brand">
                    <input
                      name="brand"
                      value={form.brand}
                      onChange={handleChange}
                      placeholder="Khaas Fragrance"
                      required
                      className={fieldClass}
                    />
                  </Field>

                  <Field label="Category">
                    <input
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      placeholder="Eau de Parfum"
                      required
                      className={fieldClass}
                    />
                  </Field>
                </div>

                {/* GENDER AND SHORT DESCRIPTION */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

                {/* REGULAR PRICE */}
                <Field label="Regular Price (PKR)">
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-medium text-[#6F6C66]">
                      Rs.
                    </span>

                    <input
                      type="number"
                      name="price"
                      value={form.price}
                      onChange={handleChange}
                      placeholder="4500"
                      min="0"
                      step="1"
                      required
                      className={`${fieldClass} pl-11`}
                    />
                  </div>

                  <p className="mt-1.5 text-[12px] text-[#8A8680]">
                    Enter the product selling price in Pakistani Rupees.
                  </p>
                </Field>

                {/* FULL DESCRIPTION */}
                <Field label="Full description">
                  <textarea
                    name="fullDescription"
                    value={form.fullDescription}
                    onChange={handleChange}
                    placeholder="Write a detailed product description..."
                    rows={4}
                    required
                    className={`${fieldClass} min-h-[110px] resize-y`}
                  />
                </Field>

                {/* PRODUCT IMAGES */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3A3835]">
                      Product images
                    </h3>

                    <span className="text-[12px] font-medium text-[#6F6C66]">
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
                        ? "border-[#1A1A1A] bg-[#F3F1ED]"
                        : "border-[#E5E0D8] bg-[#FAF9F7] hover:border-[#C9C3B8] hover:bg-[#F3F1ED]/60"
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageChange}
                      className="sr-only"
                    />

                    <div className="grid h-11 w-11 place-items-center rounded-lg bg-white text-[#1A1A1A] shadow-sm ring-1 ring-[#E5E0D8]">
                      <Icon name="upload" className="h-4 w-4" />
                    </div>

                    <p className="mt-4 text-sm font-medium text-[#1A1A1A]">
                      Drop images here or click to upload
                    </p>

                    <p className="mt-1 text-[12px] text-[#6F6C66]">
                      PNG, JPG, WEBP · up to 10MB each
                    </p>
                  </label>
                </div>

                {/* EXISTING IMAGES */}
                {existingImages.length > 0 && (
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3A3835]">
                        Existing images
                      </h3>

                      <span className="text-[12px] font-medium text-[#8A8680]">
                        {existingImages.length} saved
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {existingImages.map((image) => (
                        <div
                          key={image.publicId}
                          className="group relative overflow-hidden rounded-lg border border-[#E5E0D8] bg-[#F3F1ED]"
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
                            className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-[#1A1A1A]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-red-600"
                          >
                            <Icon name="x" className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* NEW IMAGE PREVIEWS */}
                {previewUrls.length > 0 && (
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3A3835]">
                        New image previews
                      </h3>

                      <span className="text-[12px] font-medium text-[#6F6C66]">
                        {previewUrls.length} ready
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {previewUrls.map((url, index) => (
                        <div
                          key={url}
                          className="group relative overflow-hidden rounded-lg border border-[#E5E0D8] bg-[#F3F1ED]"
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
                            className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-[#1A1A1A]/85 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-red-600"
                          >
                            <Icon name="x" className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* DRAWER FOOTER */}
              <footer className="flex items-center gap-3 border-t border-[#E5E0D8] bg-[#FAF9F7] px-6 py-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#1A1A1A] px-5 text-[12px] font-medium text-white transition-colors duration-200 hover:bg-[#333333] disabled:cursor-not-allowed disabled:opacity-50"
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
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-[#E5E0D8] bg-white px-5 text-[12px] font-medium text-[#1A1A1A] transition-colors duration-200 hover:bg-[#F3F1ED]"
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