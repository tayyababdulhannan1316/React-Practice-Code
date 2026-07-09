import { useState } from "react";
import { Button, Col, ColorPicker, message, Row, Space, Typography } from "antd";

const { Title } = Typography;
const Hero = () => {
  const [backgroundColor, setBackgroundColor] = useState(null);
  const [fullName, setFullName] = useState("");
  const handleChangeColor = () => {
    setBackgroundColor("yellow");
    message.success("background has changed")
  };
  return (
    <div style={{ backgroundColor: backgroundColor, height: "100vh" }}>
      <div className="container text-center">
        <Row>
          <Col span={24}>
            <Title level={1}>Home Page</Title>
            <Title level={2}>Hero Section</Title>
            <Title level={2}>Full Name:{fullName}</Title>
            <Space size="medium">
              <Button
                type="primary"
                size="large"
                loading={false}
                onClick={() => {
                  setFullName("Tayyab");
                }}
              >
                Get Started
              </Button>
              <Button type="primary" size="large" onClick={handleChangeColor}>
                Change Background
              </Button>
              {/* <ColorPicker value={backgroundColor} onChange={(value,color)=>{console.log("color",color)}} /> */}
              <ColorPicker
                value={backgroundColor}
                onChange={(value, color) => {
                  setBackgroundColor(color);
                }}
              />
            </Space>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Hero;
