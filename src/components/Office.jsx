function Office() {
    const offices = [
        { id: 1, name: "Main Office", location: "Kigali" },
        { id: 2, name: "Reading Room", location: "Huye" },
        { id: 3, name: "Archive Office", location: "Musanze" }
    ];

    return (
        <main style={{ maxWidth: "500px", margin: "40px auto", padding: "20px" }}>
            <h2 style={{ textAlign: "center" }}>OFFICE</h2>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th style={{ padding: "8px", border: "1px solid black" }}>ID</th>
                        <th style={{ padding: "8px", border: "1px solid black" }}>Name</th>
                        <th style={{ padding: "8px", border: "1px solid black" }}>Location</th>
                    </tr>
                </thead>
                <tbody>
                    {offices.map((o) => (
                        <tr key={o.id}>
                            <td style={{ padding: "8px", border: "1px solid black" }}>{o.id}</td>
                            <td style={{ padding: "8px", border: "1px solid black" }}>{o.name}</td>
                            <td style={{ padding: "8px", border: "1px solid black" }}>{o.location}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main>
    );
}

export default Office
