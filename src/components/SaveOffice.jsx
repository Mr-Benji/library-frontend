import { useState } from 'react'

const API_URL = "/api/offices";

function SaveOffice() {
    const [officeName, setOfficeName] = useState("");
    const [officeNumber, setOfficeNumber] = useState("");

    function saveOffice(e) {
        e.preventDefault();

        const office = {
            name: officeName,
            officeNumber: Number(officeNumber)
        };

        fetch(API_URL + "/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(office)
        })
            .then(response => {
                if (response.ok) {
                    setOfficeName("");
                    setOfficeNumber("");
                }
                return response.text();
            })
            .then(message => alert(message))
            .catch(() => alert("Could not save office"));
    }

    return (
        <div className="office-page">
            <h2>Save Office</h2>

            <form className="office-form" onSubmit={saveOffice}>
                <label>Office name:</label>
                <input value={officeName} onChange={e => setOfficeName(e.target.value)} required />

                <label>Office Number:</label>
                <input type="number" value={officeNumber} onChange={e => setOfficeNumber(e.target.value)} required />

                <span></span>
                <button type="submit">Save Office</button>
            </form>
        </div>
    );
}

export default SaveOffice
