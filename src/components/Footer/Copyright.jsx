import { Layout, Typography } from "antd";

const { Footer } = Layout;
const { Paragraph } = Typography;

const Copyright = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Footer
      style={{
        background: "#1d3550",
        textAlign: "center",
        padding: "16px 0",
      }}
    >
      <Paragraph
        style={{
          color: "#fff",
          margin: 0,
          fontFamily:"ui-sans-serif",
            fontWeight:"bold",
            fontSize:19
        }}
      >
        © {currentYear}. All rights reserved.
      </Paragraph>
    </Footer>
  );
};

export default Copyright;




// import { Col, Row , Typography } from "antd";
// import React from "react";
// const { Paragraph } = Typography;
// const Copyright = () => {
//     const currentYear = new Date().getFullYear();
//   return (
//     <footer className="bg-primary py-2">
//       <div className="container">
//       <Row>
//         <Col span={24}>
//           <Paragraph className="text-center mb-0 text-white">
//             &copy; {currentYear} . All rights reserved.
//           </Paragraph>
//         </Col>
//       </Row>
//       </div>
//     </footer>
//   );
// };

// export default Copyright;

// {/* <div className="row">
//   <div className="col-md-12">
//     <p className="text-center mb-0 text-white">&copy; {currentYear} . All rights reserved.</p>
//   </div>
// </div> */}