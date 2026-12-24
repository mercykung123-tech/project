import { useNavigate } from 'react-router';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>Welcome to Campus Café!</h1>
      <p>Skip the lunch queue. Browse our menu, add your food to the cart, and order ahead.</p>
      <button className="btn-primary btn-lg" onClick={() => navigate('/menu')}>
        Order Now
      </button>
    </div>
  );
}

export default Home;
