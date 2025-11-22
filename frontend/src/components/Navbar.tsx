import {Link} from "react-router-dom";

export default function Navbar() {
    return (
        <nav>
            <ul>
                <li><Link to={"/"}>Home</Link></li>
                <li><Link to={"/todo"}>Todo</Link></li>
                <li><Link to={"/doing"}>Doing</Link></li>
                <li><Link to={"/done"}>Done</Link></li>
            </ul>
        </nav>
    );
}