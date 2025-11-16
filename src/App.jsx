import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Components/Home"; 
import Rooms from "./Components/Rooms";
import Booking from "./Components/Booking";
import Footer from "./Components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
