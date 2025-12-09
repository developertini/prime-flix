import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Film from "./pages/Film"
import Header from "./components/Header"
import Error from "./Error"
import Favorites from "./pages/Favorites"



function RoutesApp() {
  return (
    <BrowserRouter>
    <Header />
    <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="/film/:id" element={ <Film /> } />
        <Route path="/favorites" element={ <Favorites /> } />

        <Route path="*" element={ <Error /> } />
    </Routes>
    </BrowserRouter>
  )
}

export default RoutesApp