import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const BodyComponent = () => {
    const [resInfo, setResInfo] = useState([]);
    const [searchText, setsearchText] = useState("");
    const [resInfofilter, setresInfofilter] = useState([]);
    const fetchData = async () => {
        try {
            // "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9594647&lng=77.7139411"
            const res = await fetch("https://namastedev.com/api/v1/listRestaurants");
            const data = await res.json();
            const restaurants = data?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];
            setResInfo(restaurants);
            setresInfofilter(restaurants);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return resInfo.length == 0 ? (<div >
        <img className="shimmer" src="/dataLoading.png" />
    </div>) : (<div className="body">
        <div className="search">
            <input type="text" className="search-box" onChange={(e) => {
                if (searchText.length <= 1) setResInfo(resInfofilter);
                setsearchText(e.target.value);

            }} />
            <button className="searc-btn" onClick={() => {
                let data = resInfofilter.filter((res) => res.info.name.toLowerCase().includes(searchText.toLowerCase()));
                setResInfo(data);
            }}>Search</button>
            <button onClick={() => {
                let data = resInfo.filter((check) => check.info.avgRatingString > 4.1);
                setResInfo(data);
            }}>Top Rated Restaurant</button>
        </div>
        <div className="res-container">
            {resInfo.map((restaurant) => (
                <Link key={restaurant.info.id} to={`/RestaurantMenuDetails/${restaurant.info.id}`}>
                    <RestaurantCard
                        key={restaurant.info.id}
                        resto={restaurant.info}
                    /></Link>
            ))}
        </div>
    </div>)
}

export default BodyComponent;