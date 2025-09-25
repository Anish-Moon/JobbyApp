import { useParams } from 'react-router-dom';
import './index.css';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';

const JobsItemsDetails = () => {
  const { id } = useParams();
  const [allValues, setValues] = useState(null);
  const [similarJobs,setSimilarJobs] =useState([]);
  const token = Cookies.get("myToken");

  useEffect(() => {
    const fetchJobsDetails = async () => {
      const api = `https://apis.ccbp.in/jobs/${id}`;
      const options = {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      try {
        const response = await fetch(api, options);
        const data = await response.json();
        console.log(data);
        setValues(data.job_details);
        setSimilarJobs(data.similar_jobs);
      } catch (error) {
        console.log(error);
      }
    };

    fetchJobsDetails();
  }, [id, token]);

  if (!allValues) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
    <br /><br />
      <div className="container py-3  ">
        <div className='my-cont'>
        {/* Logo + Title */}
        <div className="row align-items-center mb-3">
          <div className="col-auto">
            <img
              src={allValues.company_logo_url}
              alt="company logo"
              className="img-fluid"
              style={{ maxWidth: "100px" }}
            />
          </div>
          <div className="col">
            <h2 className="mb-1">{allValues.title}</h2>
            <span className="mr-2">⭐</span>
            <span>{allValues.rating}</span>
          </div>
        </div>

        {/* Location + Salary */}
        <div className="d-flex justify-content-between mb-3 flex-wrap">
          <div>
            <span className="mr-1">📍</span>
            <span className="mr-3">{allValues.location}</span>
            <span className="mr-1">💼</span>
            <span>{allValues.employment_type}</span>
          </div>
          <div>
            <span className="mr-1">💰</span>
            <span>{allValues.package_per_annum}</span>
          </div>
        </div>

        <hr />

        {/* Description */}
        <div className="mb-4">
          <h3>Description</h3>
          <p className="text-justify">{allValues.job_description}</p>
        </div>

        {/* Skills */}
        <h3>Skills</h3>
        <div className="row">
          {allValues.skills.map((skill) => (
            <div key={skill.name} className="col-6 col-sm-4 col-md-3 mb-3 ">
              <div className="d-flex align-items-center p-2 border rounded">
                <img
                  src={skill.image_url}
                  alt={skill.name}
                  style={{ width: "30px", height: "30px" }}
                  className="mr-2"
                />
                <p className="mb-0">{skill.name}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Life at company */}
        <h3 className="mt-4">Life at company</h3>
        <div className="row mt-3">
          <div className="col-12 col-md-7 mb-3 mb-md-0">
            <p>{allValues.life_at_company.description}</p>
          </div>
          <div className="col-12 col-md-5">
            <img
              src={allValues.life_at_company.image_url}
              alt="life at company"
              className="img-fluid w-100 rounded"
              style={{ maxHeight: "220px", objectFit: "cover" }}
            />
          </div>
        </div>
        </div>
      </div>
      <br /><br />


      {/* Similar Jobs */}
      <div className='container'>
      <h3>Similar Jobs</h3>
        <div className="row mt-3">
          {similarJobs.map((job) => (
            <div key={job.id} className="col-12 col-md-6 col-lg-4 mb-4 ">
              <div className="p-3 rounded shadow-sm h-100 similar-jobs-cont">
                <div className="d-flex align-items-center mb-2">
                  <img
                    src={job.company_logo_url}
                    alt="company logo"
                    style={{ width: "50px", height: "50px" }}
                    className="mr-2"
                  />
                  <div>
                    <h5 className="mb-1">{job.title}</h5>
                    <span>⭐ {job.rating}</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between ">
                  <span>📍 {job.location}</span>
                  <span>💼 {job.employment_type}</span>
                </div>
                <hr />
                <p className="mb-2 text-muted">{job.job_description}</p>
                
              </div>
            </div>
          ))}
        </div>
      </div>

      
    </>
  );
};

export default JobsItemsDetails;




