import { Layout, Menu, Button, Flex, Typography } from "antd";
import { useState , useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuthContext } from "../../context/Auth";

const { Header } = Layout;
const { Title } = Typography;

const Navbar = () => {
  const location = useLocation();
  const {isAuth , setIsAuth , user , setUser , handleLogout} = useAuthContext()
  // const [isAuth , setIsAuth] = useState(false)
  //  const [user , setUser] = useState({})

  const items = [
    { key: "/", label: <Link to="/">Home</Link>,},
    { key: "/about", label: <Link to="/about">About</Link>,},
    { key: "/contact", label: <Link to="/contact">Contact</Link>, },
    { key: "/hooks", label: <Link to="/hooks">Hooks</Link>, },
  ];

  // useEffect(()=>{
  //          const user = JSON.parse(localStorage.getItem("user"))
  //          if(user){
  //           setUser(user)
  //         setIsAuth(true)}
  // },[])
  // const handleLogout = () => {
  //   setIsAuth(false)
  //   setUser({})
  //   localStorage.removeItem("user")
  // }
  //Template literal
  // const firstName = "Tayyab" , lastName = "Hannan"
  // const fullName = firstName + " " + lastName + "!"
  // const name = `${firstName} ${lastName}!`
  // console.log('fullName :>> ', fullName);
  // console.log('name :>> ', name);

  return (

    <Header style={{background: "#1d3550", padding: "10px 40px", }}>
      <Flex justify="space-around" align="center">
        {/* Logo */}
        <Title level={4} style={{color: "#fff", margin: 0, fontFamily:"ui-sans-serif",fontWeight:"bold",fontSize:30}} >
          <Link to="/" style={{color: "#fff",textDecoration: "none",}}>
            React Todos
          </Link>
        </Title>

        {/* Menu */}
        <Menu
          mode= "horizontal"
          theme= "dark"
          selectedKeys={[location.pathname]}
          items={items}
          style={{
            flex: 1,
            minWidth: 0,
            marginLeft: 30,
            background:"transparent",
            fontFamily:"ui-sans-serif",
            fontWeight:"bold",
            fontSize:19,
            // borderBottom: "none",
            
          }}
        />

        {/* Buttons */}
        {!isAuth
        ?
        <>
        <Flex gap={10}>
          <Link to="/auth/login">
            <Button type="dashed" color="green" variant="solid">Login</Button>
          </Link>
          <Link to="/auth/register">
            <Button type="dashed" color="blue" variant="solid">Register</Button>
          </Link>
        </Flex>
        </>
        :
        <>
           <Flex gap={10}>
            <span className="text-white">Welcome {user.fullName}!</span>
          <Link to="/dashboard">
            <Button type="dashed" color="green" variant="solid">Dashboard</Button>
          </Link>
            <Button type="dashed" color="blue" variant="solid" onClick={handleLogout}>Logout</Button>
          {/* <Link to="/auth/register">
          </Link> */}
        </Flex>
        </>
        }
      </Flex>
    </Header>
  );
};

export default Navbar;




// import { Space } from "antd";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   return (
//     <nav className="navbar navbar-expand-lg bg-primary navbar-dark py-2" >
//   <div className="container">
//     <Link to = "/" className="navbar-brand" >React Todos</Link>
//     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
//       <span className="navbar-toggler-icon"></span>
//     </button>
//     <div className="collapse navbar-collapse" id="navbarNav">
//       <ul className="navbar-nav">
//         <li className="nav-item">
//           <Link to="/" className="nav-link active" aria-current="page">Home</Link>
//         </li>
//         <li className="nav-item">
//           <Link to="/about" className="nav-link">About</Link>
//         </li>
//         <li className="nav-item">
//           <Link to="/contact" className="nav-link">Contact</Link>
//         </li>
//       </ul>
//         <div className="d-flex ms-auto">
//          <Space>
//            <Link to="/auth/login" className="btn btn-success">Login</Link>
//           <Link to="/auth/register" className="btn btn-info ">Register</Link>
//          </Space>
//         </div>
//     </div>
//   </div>
// </nav>
//   )
// }

// export default Navbar