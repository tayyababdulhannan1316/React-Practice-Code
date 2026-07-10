import { Route, Routes } from "react-router-dom"
import Home from "./Home"
import Profile from "./Profile"
import Settings from "./Settings"

const Dashboard = () => {
  return (
    <>
    {/* <Profile /> */}
   <Routes>
    <Route index element={<Home />} />
    <Route path='/profile' element={<Profile />} />
    <Route path='/settings' element={<Settings />} />
   </Routes>
    </>
  )
}

export default Dashboard