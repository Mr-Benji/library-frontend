import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import LibraryLogin from './components/LibraryLogin'
import Dashboard from './components/Dashboard'
import OfficeList from './components/OfficeList'

function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          {/* <Route path="/" element={<LibraryLogin />} /> */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/library" element={<OfficeList />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
