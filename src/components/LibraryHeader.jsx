import { Link } from "react-router-dom";

function LibraryHeader() {
    const libraryHeader = "LIBRARY MANAGEMENT SYSTEM";

    return (
        <>
            <nav>
                <Link to="/" style={{paddingRight:"10px"}}>LOGIN</Link>
                <Link to="/dashboard" style={{paddingRight:"10px"}}>DASHBOARD</Link>
                <Link to="/library" style={{paddingRight:"10px"}}>OFFICE</Link>            </nav>
            <header>
                <div><h1>{libraryHeader}</h1></div>
                <div><p>This is the Library management system.</p></div>
            </header>
        </>
    );
}

export default LibraryHeader;
