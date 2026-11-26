import { useState } from 'react'
import OfficeList from './OfficeList'
import SaveOffice from './SaveOffice'
import DeleteOffice from './DeleteOffice'

function Dashboard() {
  const [page, setPage] = useState("list");

  return (
    <div className="layout">
      <nav className="topnav">
        <button className={page === "list" ? "active" : ""} onClick={() => setPage("list")}>
          All Offices
        </button>
        <button className={page === "save" ? "active" : ""} onClick={() => setPage("save")}>
          Save Office
        </button>
        <button className={page === "delete" ? "active" : ""} onClick={() => setPage("delete")}>
          Delete Office
        </button>
      </nav>

      <main className="content">
        {page === "list" && <OfficeList />}
        {page === "save" && <SaveOffice />}
        {page === "delete" && <DeleteOffice />}
      </main>
    </div>
  )
}

export default Dashboard
