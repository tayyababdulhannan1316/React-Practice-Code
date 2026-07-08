import { Button, Col, Row, Typography } from 'antd'

import React from 'react'
const { Title } = Typography
const FAQS = () => {
  return (
    <div>
      <div className="container text-center">
        <Row>
          <Col span={24}>
                <Title level={1} >Home Page</Title>
                <Title level={2} >FAQS Section</Title> 
                {/* <Button type='primary' size='large' loading={true}>Get Started</Button>
                <button className='btn btn-primary btn-lg ms-3'><span className='spinner spinner-border' role='status'></span></button>             */}
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default FAQS