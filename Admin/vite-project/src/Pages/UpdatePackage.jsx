import React from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import add from '../assets/add.png'
import axios from 'axios'
import { useEffect } from 'react'
import './UpdatePackage.css'
const UpdatePackage = () => {
    const { id } = useParams()
    const url = "https://tourpackage-backend.onrender.com"
    const [image, setImage] = useState(false)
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
    const fetchPackage = async () => {
        const response = await axios.get(`${url}/api/package/${id}`);
        if (response.data.success) {
            setData(response.data.data);
            setImage(response.data.data.image)
        }
    };
    useEffect(() => {
        fetchPackage();
    }, []);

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
        const response = await axios.put(`${url}/api/package/update/${id}`, formData)
        if (response.data.success) {
            alert("Package Updated Successfully")
        }
        else {
            alert(response.data.message)
        }
    }
    return (
        <div className="update-package">
            <h1>Update Package</h1>
            <form action="" className='updatepackage-form' onSubmit={onsubmit}>
                <div className="update-left">
                    <div className="update-inputs">
                        <label htmlFor="image"><img src={image instanceof File ? URL.createObjectURL(image) : `${url}/images/${image}`} alt="uplad image" /></label>
                        <input type="file" name="image" id="image" hidden onChange={(e) => { console.log("Selected file:", e.target.files[0]); setImage(e.target.files[0]); }} />
                    </div>
                    <div className="update-inputs">
                        <input type="text" name='name' value={data.name} onChange={onchange} required placeholder='Package Name' />
                    </div>
                    <div className="update-inputs">
                        <input type="text" name='price' value={data.price} onChange={onchange} required placeholder='Package Price' />
                    </div>
                    <div className="update-inputs">
                        <input type="text" name='meals' value={data.meals} onChange={onchange} required placeholder='Package Food' />
                    </div>
                    <div className="update-inputs">
                        <input type="text" name='country' value={data.country} onChange={onchange} required placeholder='Country' />
                    </div>
                </div>
                <div className="update-right">
                    <select name="category" value={data.category} onChange={onchange} id="" required  >
                        <option value="">Select Category</option>
                        <option value="Beach">Beach</option>
                        <option value="Mountains">Mountains</option>
                        <option value="Pilgrims">Pilgrims</option>
                        <option value="Safari">Safari</option>
                        <option value="International">International</option>
                        <option value="Luxury">Luxury</option>
                    </select>
                    <div className="update-inputs">
                        <input type="text" name='duration' value={data.duration} onChange={onchange} required placeholder='Package Duration' />
                    </div>
                    <div className="update-inputs">
                        <textarea rows="6" placeholder={`Day 1: Arriva lDay 2: City Tour Day 3: Beach Visit`} name='description' value={data.description} onChange={(e) =>
                            setData({
                                ...data,
                                description: e.target.value
                                    .split("\n")
                                    .filter(item => item.trim() !== "")
                            })
                        } required ></textarea>
                    </div>
                </div>
                <button type="submit" className="update-btn">Update Package</button>
            </form>
        </div>
    )
}

export default UpdatePackage
