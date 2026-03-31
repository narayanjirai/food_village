import { Link } from "react-router-dom";


const  HeaderComponent=()=> {
    return <div className="header">
        <div className="logo-container">
            <img className="logo" src="/foodlogo.png" />
        </div>
        <div className="nav-item">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
                <li>Cart</li>
            </ul>
        </div>
    </div>
} 

export default HeaderComponent;