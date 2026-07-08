import { Button, Col, Divider, Form, Input, Row, Typography  } from "antd";

const { Title } = Typography;

const Register = () => {
  return (
    <main className="auth">
      <div className="container">
        <div className="card p-3">
          <Title level={1} className="text-center mb-5">
            Register
          </Title>
          <Divider />
          <Form layout="vertical">
           <Row>
            <Col span={24}>
              <Form.Item label="First Name" name="firstname" required>
                <Input size="large" type="text" placeholder="Enter your firstname" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Last Name" name="lastname" >
                <Input size="large" type="text" placeholder="Enter your lastname" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Email" name="email" required>
                <Input size="large" type="emai" placeholder="Enter your email" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Password" name="password" required >
                <Input.Password size="large"  placeholder="Enter your password" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Confirm Password" name="confirmpassword" required>
                <Input.Password size="large"  placeholder="Please confirm your password" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Button type="primary" size="large" block>Register</Button>
            </Col>
           </Row>
          </Form>
        </div>
      </div>
    </main>
  );
};

export default Register;
