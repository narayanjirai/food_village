
const RestaurantCard = (props) => {

// Some API responses contain invalid or missing image IDs (e.g., "rng/..."), so we validate before using to avoid 404 errors and fallback to a default image.

const isValidImage = props.resto.cloudinaryImageId && !props.resto.cloudinaryImageId.startsWith("rng/") && !props.resto.cloudinaryImageId.includes("carousel");
const imgSrc="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2024/4/25/65c83649-e694-4e9b-aae6-bbd30ac16f1c_20240425T090019106.jpg";
const imageUrl = isValidImage ? `https://media-assets.swiggy.com/${props.resto.cloudinaryImageId}`: imgSrc;
    
    return <div className="res-card">
        <img className="res-log" src={imageUrl}
        />
        <h3 className="food-details">{props.resto.name}</h3>
        <h4 className="food-details">  {props.resto.cuisines.join(", ")}</h4>
        <h5 className="food-details">avgRatingString: {props.resto.avgRatingString}</h5>
        <h6 className="food-details">{props.resto.sla.deliveryTime} mins</h6>
    </div>
}

export default RestaurantCard;