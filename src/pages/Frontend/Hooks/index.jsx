
import { useEffect, useState } from 'react'
import { Button, Col, Divider, Row, Typography } from 'antd'


const { Title } = Typography
const Hooks = () => {
    const [count , setCount] = useState(0)
    const handleIncrease=()=>{
        setCount(c=>c+1)
    }
    const handleDecrease=()=>{
        setCount(c => c>0 ? c-1 : 0)

    }
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(json => console.log(json))

    },[count])
  return (
    <main>
      <div className="container text-center">
        <Row>
          <Col span={24}>
                <Title level={1} >Hooks Page</Title>
                <Title level={2} >Hooks Section</Title>             
          </Col>
          <Col span={24} className='text-center'>
          <Divider />
                <Title level={1} >UseState</Title>
                <div className='d-flex justify-content-center align-items-center'>
                <Button size='large' type='primary' onClick={handleIncrease}>Increase</Button>
                <Title level={2} className='mb-0 mx-5' >{count}</Title>
                <Button size='large' type='primary' danger onClick={handleDecrease}>Decrease</Button>
                </div>            
          </Col>
          <Col span={24} className='text-center'>
          <Divider />
                <Title level={1} >UseEffect</Title>
                           
          </Col>
        </Row>
      </div>
    </main>
  )
}

export default Hooks