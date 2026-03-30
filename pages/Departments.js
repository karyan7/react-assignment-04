import { Link, Outlet } from "react-router-dom";

export default function Departments() {
    return (
        <div>
            <h2>Departments</h2>

            <Link to="hr">HR</Link> |
            <Link to="finance">Finance</Link>

            <Outlet />
        </div>
    );
}