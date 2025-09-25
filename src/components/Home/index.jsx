import './index.css';
import Header from '../header';
import { Link } from 'react-router-dom';
import { VscSearch } from "react-icons/vsc"

const Home = () => {


    return (
        <>
            <Header />

            <div className='main-cont '>
                <div className='text-cont align-items-baseline'>
                    <h1>Welcome to <span  className='jobby-logo'>Jobby</span> - Your Gateway to Opportunities</h1>

                    <br /><br />
                    
                    {/* Mobile button */}
                    <div className="mobile-btn">
                    <Link to="/jobs">
                     <button className="my-btn">Find Jobs <VscSearch /></button>
                     </Link>
                    </div>
                    
                    <br /><br />

                    <p >Discover thousands of job opportunities from top companies.</p>
                    <p>Apply faster and grow your career today!</p>
                    <p>Jobby connects job seekers with the right opportunities and employers with the best talent. Whether you’re starting your career, looking for a change, or hiring top professionals, Jobby makes the process simple, fast, and efficient. Discover jobs, apply in just a few clicks, and take the next step toward your future today!</p>

                   
                    <div className='spacer'>
                       <br /><br />  <br /><br /><br /><br /><br />
                    </div>

                    {/* Desktop button */}
                    <div className="desktop-btn">
                    <Link to="/jobs">
                      <button className="my-btn">Find Jobs <VscSearch /></button>
                     </Link>
                    </div>
                </div>

                <div className='img-cont '>
                    <img src="src/assets/pngtree-cartoon-employees-discussing-work-png-image_7090312-4c111280-1e1d-47fb-a1c0-932d235c7bd3-removebg-preview.png" alt="" />
                </div>

            </div>
        </>

    )
};

export default Home;