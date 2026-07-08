import { Col, Row , Typography } from "antd";
import React from "react";
const { Paragraph } = Typography;
const Copyright = () => {
    const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-primary py-2">
      <div className="container">
      <Row>
        <Col span={24}>
          <Paragraph className="text-center mb-0 text-white">
            &copy; {currentYear} . All rights reserved.
          </Paragraph>
        </Col>
      </Row>
      </div>
    </footer>
  );
};

export default Copyright;

// {/* <div className="row">
//   <div className="col-md-12">
//     <p className="text-center mb-0 text-white">&copy; {currentYear} . All rights reserved.</p>
//   </div>
// </div> */}