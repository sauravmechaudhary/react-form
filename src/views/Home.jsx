import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <nav>
        <div>Saurav Chaudhary</div>
        <div>
          <Link to="/login">Login | Register</Link>
        </div>
      </nav>
      <h1>!!!!!Welcome!!!!!</h1>
      <p>First time Creating this page</p>
      <h4> Please move on the login | Register located in the navbar to proceed</h4>
    </div>
  );
};

export default Home;
