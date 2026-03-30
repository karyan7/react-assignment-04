export default function Employees() {
    const employees = ["Aryan", "Rahul", "Priya"];

    return (
        <div>
            <h2>Employees</h2>
            <ul>
                {employees.map((emp, index) => (
                    <li key={index}>{emp}</li>
                ))}
            </ul>
        </div>
    );
}