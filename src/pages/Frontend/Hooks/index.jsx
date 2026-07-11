import { useEffect, useRef, useState } from "react";
import { Button,  Col,  Divider,  Row,  Typography,  Table,  Flex,} from "antd";
import sound from "../../../assets/audio/file.mp3"
import { useAuthContext } from "../../../context/Auth";

const { Title } = Typography;

const Hooks = () => {
  const {isAuth , setIsAuth} = useAuthContext()
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);
  const audioplayer = useRef(null)

  const handleIncrease = () => {
    setCount((c) => c + 1);
    // audioplayer.current.play();
    setIsAuth(true)
    // console.log('isAuth :>> ', isAuth);
  };
  
  const handleDecrease = () => {
    setCount((c) => (c > 0 ? c - 1 : 0));
    // audioplayer.current.pause();
    setIsAuth(false)
    // console.log('isAuth :>> ', isAuth);
  };
  useEffect(() => {
  console.log('isAuth :>> ', isAuth);
}, [isAuth]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, [count]);

  // Ant Design Table Columns
  const columns = [
    { title: "ID", dataIndex: "id",  key: "id", width: 70, },
    { title: "Name", dataIndex: "name", key: "name",  },
    { title: "Username", dataIndex: "username", key: "username", },
    { title: "Email", dataIndex: "email", key: "email",},
    { title: "Phone", dataIndex: "phone", key: "phone",},
    { title: "Website", dataIndex: "website",key: "website",},
    { title: "Company Name", dataIndex: ["company", "name"], key: "company",},
    { title: "City", dataIndex: ["address", "city"], key: "city", },
    { title: "Address", key: "address",  
          render: (_, record) =>
        `${record.address.street}, ${record.address.suite}, ${record.address.zipcode}`,},
  ];

  return (
    <main>
      <div className="container">
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <Title level={1}>Hooks Page</Title>
            <Title level={2}>Hooks Section</Title>
            <Title level={3}>isAuth:{isAuth?"true":"false"}</Title>
          </Col>

          <Col span={24}>
            <Divider />
            <Title level={2}>useState</Title>
            <Flex justify="center" align="center" gap={30}>
              <Button type="primary" size="large" onClick={handleIncrease}>Increase</Button>
              <Title level={2} style={{ margin: 0 }}> {count} </Title> 
              <Button type="primary" danger size="large" onClick={handleDecrease}>Decrease</Button>
            </Flex>
          </Col>

          <Col span={24}>
            <Divider />
            <Flex vertical justify="center" align="center" >
            <Title level={1}>useRef</Title>
            {/* <h1 ref={mainHeading}>Heading 1</h1> */}
            <audio src={sound} ref={audioplayer}></audio>


              
            </Flex>
          </Col>
          <Col span={24}>
            <Divider />

            <Title level={2}>useEffect</Title>
            <Title level={3}>Users</Title>

            <Table
              columns={columns}
              dataSource={users}
              rowKey="id"
              bordered
              pagination={{ pageSize: 5 }}
              scroll={{ x: 1400 }}
            />
          </Col>
        </Row>
      </div>
    </main>
  );
};

export default Hooks;






// import { useEffect, useState } from 'react'
// import { Button, Col, Divider, Row, Typography , Table} from 'antd'


// const { Title } = Typography

// const Hooks = () => {
//     const [count , setCount] = useState(0)
//     const [users , setUsers] = useState([])

//     const handleIncrease=()=>{
//         setCount(c=>c+1)
//     }
//     const handleDecrease=()=>{
//         setCount(c => c>0 ? c-1 : 0)

//     }
//     useEffect(()=>{
//         fetch('https://jsonplaceholder.typicode.com/users')
//       .then(response => response.json())
//       // .then(data => console.log('data :>> ', data))
//       .then(data => setUsers(data))

//     },[count])
//     // console.log('users :>> ', users);
//   return (
//     <main>
//       <div className="container text-center">
//         <Row>
//           <Col span={24}>
//                 <Title level={1} >Hooks Page</Title>
//                 <Title level={2} >Hooks Section</Title>             
//           </Col>
//           <Col span={24} className='text-center'>
//           <Divider />
//                 <Title level={1} >UseState</Title>
//                 <div className='d-flex justify-content-center align-items-center'>
//                 <Button size='large' type='primary' onClick={handleIncrease}>Increase</Button>
//                 <Title level={2} className='mb-0 mx-5' >{count}</Title>
//                 <Button size='large' type='primary' danger onClick={handleDecrease}>Decrease</Button>
//                 </div>            
//           </Col>
//           <Col span={24} className='text-center'>
//           <Divider />
//                 <Title level={1} >UseEffect</Title>
//                 <Title level={2} >Users</Title>
//                 <table className='table table-striped table-danger'>
//                 <thead>

//                   <tr>
                    
//                     <th>ID</th>
//                     <th>Name</th>
//                     <th>UserName</th>
//                     <th>Email</th>
//                     <th>Phone</th>
//                     <th>Website</th>
//                     <th>Company Name</th>
//                     <th>City</th>
//                     <th>Address</th>
//                   </tr>
//                 </thead>
//                 <tbody>

//                   {users.map((user,i)=>{
//                     return    <tr key={i}>
                    
//                     <td>{user.id}</td>
//                     <td>{user.name}</td>
//                     <td>{user.username}</td>
//                     <td>{user.email}</td>
//                     <td>{user.phone}</td>
//                     <td>{user.website}</td>
//                     <td>{user.company.name}</td>
//                     <td>{user.address.city}</td>
//                     <td>{user.address.street}{user.address.suite}{user.address.zipcode}</td>
//                   </tr>
//                   })}
//                 </tbody>
               
//                 </table>
                           
//           </Col>
//         </Row>
//       </div>
//     </main>
//   )
// }

// export default Hooks