import { Space } from "antd";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-primary navbar-dark py-2" >
  <div className="container">
    <Link to = "/" className="navbar-brand" >React Todos</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link to="/" className="nav-link active" aria-current="page">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/about" className="nav-link">About</Link>
        </li>
        <li className="nav-item">
          <Link to="/contact" className="nav-link">Contact</Link>
        </li>
      </ul>
        <div className="d-flex ms-auto">
         <Space>
           <Link to="/auth/login" className="btn btn-success">Login</Link>
          <Link to="/auth/register" className="btn btn-info ">Register</Link>
         </Space>
        </div>
    </div>
  </div>
</nav>
  )
}

export default Navbar