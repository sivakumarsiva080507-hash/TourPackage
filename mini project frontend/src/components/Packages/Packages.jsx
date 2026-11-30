import React, { useContext, useState, useEffect } from 'react';
import './Packages.css';
import { useNavigate } from 'react-router-dom';
import { Storecontext } from '../../Storecontext';
import axios from 'axios';

const Packages = ({ category }) => {
    const navigate = useNavigate();
    const { URL } = useContext(Storecontext);

    const [packages, setPackages] = useState([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const fetchPackages = async () => {
        try {
            const response = await axios.get(`${URL}/api/package/all`);

            if (response.data.success) {
                setPackages(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching packages:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPackages();
    }, []);

    const filteredPackages = packages.filter((pkg) => {
        const searchText = search.trim().toLowerCase();

        const matchesSearch =
            pkg.name?.toLowerCase().includes(searchText) ||
            String(pkg.price ?? '').toLowerCase().includes(searchText) ||
            pkg.category?.toLowerCase().includes(searchText) ||
            pkg.country?.toLowerCase().includes(searchText);

        const matchesCategory =
            category === 'All' || pkg.category === category;

        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return <h2 className="loading"></h2>;
    }

    return (
        <div className="packages" id="packages">
            <h2>Our Packages</h2>

            <input
                type="text"
                className="package-search"
                placeholder="Search by package name, country, price..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="packages-list">
                <div className="packages-card">
                    {filteredPackages.length > 0 ? (
                        filteredPackages.map((item) => (
                            <div className="package-card" key={item._id}>
                                <img
                                    src={`${URL}/images/${item.image}`}
                                    alt={item.name}
                                />

                                <h3>{item.name}</h3>
                                <h4>₹ {item.price}</h4>

                                <button
                                    onClick={() => {
                                        window.scrollTo({
                                            top: 0,
                                            left: 0,
                                            behavior: 'instant'
                                        });

                                        navigate(`/package/${item._id}`);
                                    }}
                                    className="book-btn"
                                >
                                    Book Now
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="no-packages">
                            No packages found. Try another search!
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Packages;