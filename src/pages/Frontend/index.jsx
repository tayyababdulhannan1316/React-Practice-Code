import { Routes , Route} from "react-router-dom"
import Footer from "../../components/Footer"
import Header from "../../components/Header"
import About from "./About"
import Contact from "./Contact"
import Home from "./Home"
import Hooks from "./Hooks"
import NotFound from "./NotFound"


const Frontend = () => {
  return (
    <>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="hooks" element={<Hooks />} />
      <Route path="*" element={<NotFound />} />
      {/* <Route path = "*" element = {<main><h1>404 Not Found</h1></main>} /> */}
    </Routes>
    {/* <Home /> */}
    {/* <About />
    <Contact /> */}
    <Footer />
    </>
  )
}

export default Frontend