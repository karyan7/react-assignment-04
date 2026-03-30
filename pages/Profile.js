import { useParams } from "react-router-dom";

export default function Profile() {
    const { id } = useParams();

    return (
        <div>
            <h2>Profile Page</h2>
            <p>Employee ID: {id}</p>
        </div>
    );
}