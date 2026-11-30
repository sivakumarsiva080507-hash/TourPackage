import { useEffect, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { toast } from "react-toastify";
import {
  MdDelete,
  MdEdit,
  MdClose,
  MdSave,
  MdSearch,
} from "react-icons/md";

const AllPackages = () => {
  const [packages, setPackages] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editPkg, setEditPkg] = useState(null); // package being edited
  const [editForm, setEditForm] = useState({});
  const [saving, setSaving] = useState(false);

  const fetchPackages = async () => {
    setLoading(true);
    try {
     
      const response= await axios.get(`${BACKEND_URL}/api/package/all`);
      if(response.data.success)
      setPackages(response.data.data);
      setFiltered(response.data.data);
      
    } catch {
      toast.error("Failed to fetch packages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      packages.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.country?.toLowerCase().includes(q)
      )
    );
  }, [search, packages]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this package?")) return;
    try {
      await axios.post(`${BACKEND_URL}/api/package/remove`, 
         { id },
      );
      toast.success("Package deleted!");
      setPackages((prev) => prev.filter((p) => p._id !== id));
    } catch {
      toast.error("Failed to delete package.");
    }
  };

  const openEdit = (pkg) => {
    setEditPkg(pkg._id);
    setEditForm({
      name: pkg.name || "",
      category: pkg.category || "",
      price: pkg.price || "",
      country: pkg.country || "",
      duration: pkg.duration || "",
      meals: pkg.meals || "",
      image: pkg.image || "",
    });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (id) => {
    setSaving(true);
    try {
      await axios.put(`${BACKEND_URL}/api/package/update/${id}`, {
        ...editForm,
        price: Number(editForm.price),
      });
      toast.success("Package updated!");
      setPackages((prev) =>
        prev.map((p) =>
          p._id === id ? { ...p, ...editForm, price: Number(editForm.price) } : p
        )
      );
      setEditPkg(null);
    } catch {
      toast.error("Failed to update package.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-800">All Packages</h2>
          <p className="text-sm text-gray-400">
            Total:{" "}
            <span className="font-semibold text-indigo-600">
              {packages.length}
            </span>{" "}
            packages
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <MdSearch
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search packages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white shadow-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-indigo-50 text-indigo-700 text-left">
                <th className="px-5 py-4 font-semibold">#</th>
                <th className="px-5 py-4 font-semibold">Image</th>
                <th className="px-5 py-4 font-semibold">Name</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Country</th>
                <th className="px-5 py-4 font-semibold">Duration</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <tr key={i} className="border-t border-gray-100 animate-pulse">
                    {Array.from({ length: 8 }).map((_, j) => (
                      <td key={j} className="px-5 py-4">
                        <div className="h-4 bg-gray-100 rounded w-3/4" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-gray-400">
                    No packages found.
                  </td>
                </tr>
              ) : (
                filtered.map((pkg, index) =>
                  editPkg === pkg._id ? (
                    /* Edit Row */
                    <tr
                      key={pkg._id}
                      className="border-t border-gray-100 bg-indigo-50"
                    >
                      <td className="px-5 py-3">{index + 1}</td>
                      <td className="px-5 py-3">
                        <input
                          name="image"
                          value={editForm.image}
                          onChange={handleEditChange}
                          className={inputClass}
                          placeholder="image.jpg"
                        />
                      </td>
                      <td className="px-5 py-3">
                        <input
                          name="name"
                          value={editForm.name}
                          onChange={handleEditChange}
                          className={inputClass}
                        />
                      </td>
                      <td className="px-5 py-3">
                        <input
                          name="category"
                          value={editForm.category}
                          onChange={handleEditChange}
                          className={inputClass}
                        />
                      </td>
                      <td className="px-5 py-3">
                        <input
                          name="country"
                          value={editForm.country}
                          onChange={handleEditChange}
                          className={inputClass}
                        />
                      </td>
                      <td className="px-5 py-3">
                        <input
                          name="duration"
                          value={editForm.duration}
                          onChange={handleEditChange}
                          className={inputClass}
                        />
                      </td>
                      <td className="px-5 py-3">
                        <input
                          name="price"
                          type="number"
                          value={editForm.price}
                          onChange={handleEditChange}
                          className={inputClass}
                        />
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleUpdate(pkg._id)}
                            disabled={saving}
                            className="p-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                          >
                            <MdSave size={16} />
                          </button>
                          <button
                            onClick={() => setEditPkg(null)}
                            className="p-1.5 rounded-lg bg-gray-200 text-gray-600 hover:bg-gray-300 transition-colors"
                          >
                            <MdClose size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    /* Normal Row */
                    <tr
                      key={pkg._id}
                      className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-5 py-4 text-gray-500">{index + 1}</td>
                      <td className="px-5 py-4">
                        <div className="w-12 h-10 rounded-lg bg-indigo-100 flex items-center justify-center overflow-hidden">
                          {pkg.image ? (
                            <span className="text-xs text-indigo-400 font-medium text-center px-1 leading-tight">
                              <img src={`${BACKEND_URL}/images/${pkg.image}`} alt="" />
                            </span>
                          ) : (
                            <span className="text-xs text-gray-300">No img</span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-800">
                        {pkg.name}
                      </td>
                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">
                          {pkg.category || "—"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-500">
                        {pkg.country || "—"}
                      </td>
                      <td className="px-5 py-4 text-gray-500">
                        {pkg.duration || "—"}
                      </td>
                      <td className="px-5 py-4 font-semibold text-gray-700">
                        ₹{Number(pkg.price).toLocaleString("en-IN")}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openEdit(pkg)}
                            className="p-1.5 rounded-lg bg-yellow-50 text-yellow-600 hover:bg-yellow-100 transition-colors"
                          >
                            <MdEdit size={17} />
                          </button>
                          <button
                            onClick={() => handleDelete(pkg._id)}
                            className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                          >
                            <MdDelete size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllPackages;
