import { useState } from 'react'

const API_URL = "/api/offices";

function DeleteOffice() {
    const [officeNumber, setOfficeNumber] = useState("");

    function deleteOffice(e) {
        e.preventDefault();

        fetch(API_URL + "/all")
            .then(response => response.json())
            .then(offices => {
                const office = offices.find(o => o.officeNumber === Number(officeNumber));

                if (!office) {
                    alert("Office not found");
                    return;
                }

                return fetch(API_URL + "/delete/" + office.id, { method: "DELETE" })
                    .then(response => {
                        if (response.ok) {
                            setOfficeNumber("");
                        }
                        return response.text();
                    })
                    .then(message => alert(message));
            })
            .catch(() => alert("Could not delete office"));
    }

    return (
        <div className="office-page">
            <h2>Delete Office</h2>

            <form className="office-form" onSubmit={deleteOffice}>
                <label>Office Number:</label>
                <input type="number" value={officeNumber} onChange={e => setOfficeNumber(e.target.value)} required />

                <span></span>
                <button type="submit">Delete Office</button>
            </form>
        </div>
    );
}

export default DeleteOffice
