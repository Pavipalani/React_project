import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Carousel from '../components/Carousel';
import Cards from '../components/Cards';
import About from '../components/Aboutsection';
import Footer from '../components/Footer';
function Home(){
    const nav=useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  
  return (
    <>
      <Navbar user={user} />
      <Carousel />
      <Cards />
          <About />
        <Footer />
       
    </>
  );
}

export default Home;