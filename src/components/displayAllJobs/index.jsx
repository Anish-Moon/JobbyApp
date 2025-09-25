import './index.css';
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router-dom';


const DisplayAllJobs = (props) => {

    const { jobsItems } = props;

    return (

        <Link to={`/jobs/${jobsItems.id}`} style={{textDecoration: "none"}}>
            <li className='w-100 list-item mb-3 my-rounded p-3'>
            <div className='d-flex'>

                <img src={jobsItems.company_logo_url} width="70px" className="company-logo" />

                <div className='ml-3'>

                    <h3>{jobsItems.title}</h3>

                    <FaStar  className='text-warning mr-2' />

                    <span>{jobsItems.rating}</span>

                </div>

            </div>
            <br />
            <div className='d-flex justify-content-between'>
                    <div className=''>
                        <span>📍</span>
                        <span className='mr-1 mr-3'>{jobsItems.location}</span>
                        
                        <span className='mr-1'>💼</span>
                        <span >{jobsItems.employment_type}</span>
                    </div>
                    <div className='d-flex'>
                    <span>💰</span>
                    <h5>{jobsItems.package_per_annum}</h5>
                    </div>
                </div>

                <hr />
                <h5>Description</h5>
                <p style={{textAlign:"justify"}}>{jobsItems.job_description}</p>
        </li>
        </Link>
    )
};

export default DisplayAllJobs;