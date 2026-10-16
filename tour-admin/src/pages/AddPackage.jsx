import { useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { toast } from "react-toastify";
import { MdAddCircle, MdClose } from "react-icons/md";

const initialForm = {
  name: "",
  category: "",
  price: "",
  country: "",
  duration: "",
  meals: "",
  image: "",
  description: [""],
};

const AddPackage = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleDescriptionChange = (index, value) => {
    const updated = [...form.description];
    updated[index] = value;
    setForm({ ...form, description: updated });
  };

  const addDescriptionLine = () => {
    setForm({ ...form, description: [...form.description, ""] });
  };

  const removeDescriptionLine = (index) => {
    const updated = form.description.filter((_, i) => i !== index);
    setForm({ ...form, description: updated.length ? updated : [""] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.country) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        description: form.description.filter((d) => d.trim() !== ""),
      };
      await axios.post(`${BACKEND_URL}/api/package/add`, payload);
      toast.success("Package added successfully!");
      setForm(initialForm);
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Failed to add package. Try again."
      );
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
            <p className="text-xs text-gray-400">Fill in the details below to create a tour package</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>
                Package Name <span className="text-red-500">*</span>
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Singapore & Malaysia"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select Category</option>
                <option value="International">International</option>
                <option value="Domestic">Domestic</option>
                <option value="Adventure">Adventure</option>
                <option value="Honeymoon">Honeymoon</option>
                <option value="Family">Family</option>
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>
                Price (₹) <span className="text-red-500">*</span>
              </label>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="e.g. 74999"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label className={labelClass}>
                Country <span className="text-red-500">*</span>
              </label>
              <input
                name="country"
                value={form.country}
                onChange={handleChange}
                placeholder="e.g. Singapore & Malaysia"
                className={inputClass}
                required
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Duration</label>
              <input
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="e.g. 4 Days / 3 Nights"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Meals</label>
              <input
                name="meals"
                value={form.meals}
                onChange={handleChange}
                placeholder="e.g. Meals included"
                className={inputClass}
              />
            </div>
          </div>

          {/* Image */}
          <div>
            <label className={labelClass}>Image Filename</label>
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="e.g. international_2.jpg"
              className={inputClass}
            />
          </div>

          {/* Description */}
          <div>
            <label className={labelClass}>Description (Day-wise Itinerary)</label>
            <div className="space-y-2">
              {form.description.map((line, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    value={line}
                    onChange={(e) => handleDescriptionChange(i, e.target.value)}
                    placeholder={`Day ${i + 1}: ...`}
                    className={`${inputClass} flex-1`}
                  />
                  <button
                    type="button"
                    onClick={() => removeDescriptionLine(i)}
                    className="p-2 rounded-lg text-red-400 hover:bg-red-50 transition-colors"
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
              className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-60"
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
