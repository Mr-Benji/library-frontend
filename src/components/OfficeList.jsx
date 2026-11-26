import { useEffect, useState } from 'react'

const API_URL = "/api/offices";

function OfficeList() {
    const [offices, setOffices] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch(API_URL + "/all")
            .then(response => {
                if (!response.ok) {
                    throw new Error();
                }
                return response.json();
            })
            .then(data => setOffices(data))
            .catch(() => alert("Could not load offices"));
    }, []);

    function deleteOffice(office) {
        if (!confirm("Delete office " + office.officeNumber + "?")) {
            return;
        }

        fetch(API_URL + "/delete/" + office.id, { method: "DELETE" })
            .then(response => {
                if (response.ok) {
                    setOffices(list => list.filter(o => o.id !== office.id));
                }
                return response.text();
            })
            .then(message => alert(message))
            .catch(() => alert("Could not delete office"));
    }

    function updateOffice() {
        alert("Update is not implemented yet");
    }

    const filteredOffices = offices.filter(office => {
        const name = office.name ? office.name.toLowerCase() : "";
        const number = office.officeNumber ? office.officeNumber.toString() : "";

        return name.includes(search.toLowerCase()) || number.includes(search);
    });

    return (
        <div className="office-list">
            <h2>Available Offices</h2>

            <input
                className="search"
                type="text"
                placeholder="Search by office name or number"
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <table>
                <thead>
                    <tr>
                        <th>Office Name</th>
                        <th>Office Number</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredOffices.map(office => (
                        <tr key={office.id}>
                            <td>{office.name}</td>
                            <td>{office.officeNumber}</td>
                            <td className="actions">
                                <button className="update" onClick={updateOffice}>Update</button>
                                <button className="delete" onClick={() => deleteOffice(office)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {filteredOffices.length === 0 && <p>No offices found</p>}
        </div>
    );
}

export default OfficeList
