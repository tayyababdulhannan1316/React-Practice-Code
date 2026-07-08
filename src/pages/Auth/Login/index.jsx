import { Button, Col, Divider, Form, Input, Row, Typography  } from "antd";

const { Title } = Typography;

const Login = () => {
  return (
    <main className="auth">
      <div className="container">
        <div className="card p-3">
          <Title level={1} className="text-center mb-5">
            Login
          </Title>
          <Divider />
          <Form layout="vertical">
           <Row>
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
              <Button type="primary" size="large" block>Login</Button>
            </Col>
           </Row>
          </Form>
        </div>
      </div>
    </main>
  );
};

export default Login;
