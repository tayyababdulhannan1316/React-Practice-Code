import Lottie from "lottie-react";
import notFoundAnimation from "../../../assets/lottie/Error 404.json";

const NotFound = () => {
  return (
    <main className="container text-center py-5">
      <div style={{ maxWidth: "500px", margin: "0 auto" }}>
        {/* <Lottie animationData={notFoundAnimation} loop /> */}
      </div>

      <h1>404 - Page Not Found</h1>
    </main>
  );
};

export default NotFound;