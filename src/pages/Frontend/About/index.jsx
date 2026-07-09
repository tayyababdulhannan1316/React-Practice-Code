import { Col, Row, Space, Typography } from 'antd'

import React from 'react'
import BtnCustom from '../../../components/BtnCustom'
const { Title } = Typography
const About = () => {
  return (
    <main>
      <div className="container text-center">
        <Row>
          <Col span={24}>
                <Title level={1} >About Page</Title>
                <Title level={2} >About Section</Title>  
                <Title level={2} >Custom button Component</Title>  
                         
          </Col>
          <Col span={24} className='text-center'>
          <Space>
            <BtnCustom type="primary" text="Primary" />
            <BtnCustom type="secondary" text="Secondary" />
            <BtnCustom type="success" text="Success" />
            <BtnCustom type="danger" text="Danger" />
            <BtnCustom type="info" text="Info" />
            <BtnCustom type="warning" text="Warning" />
            <BtnCustom type="dark" text="Dark" />
            <BtnCustom type="light"  />
          </Space>
          </Col>
        </Row>
      </div>
    </main>
  )
}

export default About