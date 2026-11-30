import { useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { toast } from "react-toastify";
import { MdAddCircle, MdClose, MdImage } from "react-icons/md";

const initialForm = {
  name: "", category: "", price: "", country: "",
  duration: "", meals: "", description: [""],
};

const AddPackage = () => {
  const [form,      setForm]      = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);   // actual file
  const [preview,   setPreview]   = useState(null);   // local preview URL
  const [loading,   setLoading]   = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ── Description handlers ──────────────────────────────────────────────────
  const handleDescriptionChange = (index, value) => {
    const updated = [...form.description];
    updated[index] = value;
    setForm({ ...form, description: updated });
  };

  const addDescriptionLine = () =>
    setForm({ ...form, description: [...form.description, ""] });

  const removeDescriptionLine = (index) => {
    const updated = form.description.filter((_, i) => i !== index);
    setForm({ ...form, description: updated.length ? updated : [""] });
  };

  // ── Image file picker ─────────────────────────────────────────────────────
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file)); // show local preview
  };

  // ── Submit ────────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.country) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      // Use FormData so the image file is sent as multipart
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => {
        if (key === "description") {
          // send each description item separately so backend gets an array
          const validLines = val.filter((d) => d.trim() !== "");
          validLines.forEach((line) => formData.append("description[]", line));
        } else {
          formData.append(key, val);
        }
      });
      formData.set("price", Number(form.price));
      if (imageFile) formData.append("image", imageFile);

      await axios.post(`${BACKEND_URL}/api/package/add`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Package added successfully!");
      setForm(initialForm);
      setImageFile(null);
      setPreview(null);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to add package.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white shadow-sm";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-xl bg-indigo-50">
            <MdAddCircle size={26} className="text-indigo-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-800">Add New Package</h2>
            <p className="text-xs text-gray-400">Fill in the details to create a tour package</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Package Name <span className="text-red-500">*</span></label>
              <input name="name" value={form.name} onChange={handleChange}
                placeholder="e.g. Singapore & Malaysia" className={inputClass} required />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select name="category" value={form.category} onChange={handleChange} className={inputClass}>
                <option value="">Select Category</option>
                <option value="International">International</option>
                <option value="Domestic">Domestic</option>
                <option value="Adventure">Adventure</option>
                <option value="Honeymoon">Honeymoon</option>
                <option value="Family">Family</option>
                <option value="Beach">Beach</option>
                <option value="Mountain">Mountain</option>
                <option value="Safari">Safari</option>
                <option value="Pilgrim">Pilgrim</option>
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Price (₹) <span className="text-red-500">*</span></label>
              <input name="price" type="number" value={form.price} onChange={handleChange}
                placeholder="e.g. 74999" className={inputClass} required />
            </div>
            <div>
              <label className={labelClass}>Country <span className="text-red-500">*</span></label>
              <input name="country" value={form.country} onChange={handleChange}
                placeholder="e.g. Singapore & Malaysia" className={inputClass} required />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Duration</label>
              <input name="duration" value={form.duration} onChange={handleChange}
                placeholder="e.g. 4 Days / 3 Nights" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Meals</label>
              <input name="meals" value={form.meals} onChange={handleChange}
                placeholder="e.g. Meals included" className={inputClass} />
            </div>
          </div>

          {/* ✅ Image upload with preview */}
          <div>
            <label className={labelClass}>Package Image</label>
            <div className="flex items-center gap-4">
              <label className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed
                                border-indigo-200 bg-indigo-50 cursor-pointer hover:border-indigo-400 transition-colors">
                <MdImage size={22} className="text-indigo-400 shrink-0" />
                <span className="text-sm text-indigo-500">
                  {imageFile ? imageFile.name : "Click to upload image"}
                </span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>

              {/* Preview */}
              {preview && (
                <div className="relative w-20 h-14 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                  <img src={preview} alt="preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => { setImageFile(null); setPreview(null); }}
                    className="absolute top-0.5 right-0.5 bg-red-500 text-white rounded-full p-0.5"
                  >
                    <MdClose size={12} />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ✅ Description — one row per day */}
          <div>
            <label className={labelClass}>
              Description{" "}
              <span className="text-gray-400 font-normal">(one line per day)</span>
            </label>
            <div className="space-y-2">
              {form.description.map((line, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <span className="text-xs font-bold text-indigo-400 w-12 shrink-0">
                    Day {i + 1}
                  </span>
                  <input
                    value={line}
                    onChange={(e) => handleDescriptionChange(i, e.target.value)}
                    placeholder={`e.g. Arrival and sightseeing`}
                    className={`${inputClass} flex-1`}
                  />
                  <button
                    type="button"
                    onClick={() => removeDescriptionLine(i)}
                    className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <MdClose size={18} />
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addDescriptionLine}
              className="mt-2 text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
            >
              <MdAddCircle size={16} /> Add Day
            </button>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl
                         hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-60"
            >
              {loading ? "Adding Package..." : "Add Package"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPackage;