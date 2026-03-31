import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const RestaurantMenuDetails = () => {
    const [restroName, setrestroNamw] = useState('');
    const [avgRating, setavgRating] = useState('');
    const [cuisines, setcuisines] = useState([]);
    const [costForTwo, setcostForTwo] = useState();
    const [menuItem, setMenuItem] = useState([]);
    const { id } = useParams();

    const fetchRestroDetails = async (props) => {
        const data = await fetch(`https://namastedev.com/api/v1/listRestaurantMenu/${id}`);
        const restData = await data.json();
        const { name, avgRating, cuisines, costForTwo } = restData.data?.cards[2]?.card?.card?.info;
        let MenuItem = restData.data?.cards[4].groupedCard.cardGroupMap.REGULAR.cards;
        setMenuItem(MenuItem)
        setrestroNamw(name);
        setavgRating(avgRating);
        setcuisines(cuisines);
        setcostForTwo(costForTwo);
    }

    useEffect(() => {
        fetchRestroDetails();
    }, [])

    return (<div className="menuList">
        <h1>{restroName} <span>{avgRating}⭐</span> </h1>
        <p>{cuisines.join(", ")}.  <span>{costForTwo}</span></p>
        <h3>Menu List</h3>
        {
            menuItem.map((list) => {
                if (Object.keys(list).length) {
                    return list.card?.card?.itemCards.map((item) => (
                        (<div key={item.card?.info?.id}>
                            {/* <img className="menuItemImgs" src={`https://media-assets.swiggy.com/${item.card?.info?.imageId}`} /> */}
                            <p key={item.card?.info?.id}>{item.card?.info?.name} - {(item.card?.info?.price) / 100}₹</p>
                        </div>)
                    ));
                }
                return null;
            })
        }
    </div>)
}

export default RestaurantMenuDetails;