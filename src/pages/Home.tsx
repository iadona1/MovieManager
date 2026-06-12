import React from "react";
import MoviesList from "../components/Movies";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const Home: React.FC = () => {
   const navigate = useNavigate();

  return (
    <>
      
    <div>
      <h1 className="text-3xl font-bold text-center mt-4">Movie Explorer</h1>
      <MoviesList />
      <h1 className="text-3x1 font-bold text-center mt-4">Favorites</h1>
 

        <button
          onClick={() => navigate("/create-list")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            marginTop: "20px",
            cursor: "pointer",
          }}
        >
          Create List Page
        </button>
      </div>
      <Link to="/lists">
</Link>

      
      <div>
         <button>
           <Link to="/my-lists">My Lists</Link>
          </button>
        </div>
    
      </>

      
  );
  
};

export default Home;
