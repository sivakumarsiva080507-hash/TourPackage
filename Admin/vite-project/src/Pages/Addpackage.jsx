import React, { useState } from 'react'
import './Addpackage.css'
import add from '../assets/add.png'
import axios from 'axios'
const Addpackage = () => {
  const [image, setImage] = useState(false)
  const url = "https://tourpackage-backend.onrender.com"
  const [data, setData] = useState({
    name: "",
    image: "",
    duration: "",
    meals: "",
    category: "",
    price: "",
    description: [],
    country: "",
  })
  const onchange = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData(data => ({ ...data, [name]: value }))
  }
  const onsubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData()
    formData.append("name", data.name)
    formData.append("price", data.price)
    formData.append("category", data.category)
    formData.append("country", data.country)
    formData.append("description", data.description)
    formData.append("image", image)
    formData.append("duration", data.duration)
    formData.append("meals", data.meals)
    const response = await axios.post(`${url}/api/package/add`, formData)
    if (response.data.success) {
      alert("Package added Successfully")
      setImage(false)
    }
    else {
      alert(response.data.message)
    }
  }
  return (
    <div className="addpackage">
      <h1>Add Packages</h1>
      <form action="" className='addpackage-form' onSubmit={onsubmit}>
        <div className="addform-left">
          <div className="addform-inputs">
            <label htmlFor="image"><img src={image ? URL.createObjectURL(image) : add} alt="uplad image" /></label>
            <input type="file" name="image" id="image" hidden onChange={(e) => { console.log("Selected file:", e.target.files[0]); setImage(e.target.files[0]); }} />
          </div>
          <div className="addform-inputs">
            <input type="text" name='name' value={data.name} onChange={onchange} required placeholder='Package Name' />
          </div>
          <div className="addform-inputs">
            <input type="text" name='price' value={data.price} onChange={onchange} required placeholder='Package Price' />
          </div>
          <div className="addform-inputs">
            <input type="text" name='meals' value={data.meals} onChange={onchange} required placeholder='Package Food' />
          </div>
          <div className="addform-inputs">
            <input type="text" name='country' value={data.country} onChange={onchange} required placeholder='Country' />
          </div>
        </div>
        <div className="addform-right">
          <select name="category" value={data.category} onChange={onchange} id="" required  >
            <option value="">Select Category</option>
            <option value="Beach">Beach</option>
            <option value="Mountains">Mountains</option>
            <option value="Pilgrims">Pilgrims</option>
            <option value="Safari">Safari</option>
            <option value="International">International</option>
            <option value="Luxury">Luxury</option>
          </select>
          <div className="addform-inputs">
            <input type="text" name='duration' value={data.duration} onChange={onchange} required placeholder='Package Duration' />
          </div>
          <div className="addform-inputs">
            <textarea rows="6" placeholder={`Day 1: Arriva lDay 2: City Tour Day 3: Beach Visit`} name='description' value={data.descripton} onChange={(e) =>
              setData({
                ...data,
                description: e.target.value
                  .split("\n")
                  .filter(item => item.trim() !== "")
              })
            } required ></textarea>
          </div>
        </div>
        <button type="submit" className="submit-btn">Add Package</button>
      </form>
    </div>
  )
}

export default Addpackage
