import './App.css'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import MainFeed from './components/MainFeed'
import RightSidebar from './components/RightSidebar'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />

      {/* Page Container */}
      <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
        {/* The Grid */}
        <div className="w3-row">
          <Sidebar />
          <MainFeed />
          <RightSidebar />
        </div>
      </div>
      <br />

      <Footer />
    </>
  )
}

export default App
