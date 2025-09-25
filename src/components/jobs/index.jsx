import './index.css';
import Header from '../header';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import DisplayAllJobs from '../displayAllJobs';
import FilterSection from '../filterSection';

// Skeleton Loader Component
const SkeletonJobCard = () => {
    return (
        <li className="skeleton-job-card" style={{ listStyle: "none", marginBottom: "20px", padding: "15px", borderRadius: "8px", background: "#fff", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
            <div className="skeleton-header">
                <div className="skeleton-logo"></div>
                <div className="skeleton-title-container">
                    <div className="skeleton-title"></div>
                    <div className="skeleton-rating"></div>
                </div>
            </div>
            <div className="skeleton-details">
                <div className="skeleton-line short"></div>
                <div className="skeleton-line medium"></div>
                <div className="skeleton-line long"></div>
            </div>
            <div className="skeleton-footer">
                <div className="skeleton-tag"></div>
                <div className="skeleton-tag"></div>
            </div>
        </li>
    );
};

const Jobs = () => {
    const [allValues, setValues] = useState({
        jobsArr: [],
        empType: [],
        minPackage: "",
        userInput: ""
    });
    const [isLoading, setIsLoading] = useState(true);
    const token = Cookies.get("myToken");

    useEffect(() => {
        const fetchJobs = async () => {
            setIsLoading(true);
            const { empType, minPackage, userInput } = allValues;
            const api = `https://apis.ccbp.in/jobs?employment_type=${empType}&minimum_package=${minPackage}&search=${userInput}`;
            const options = {
                method: "GET",
                headers: { Authorization: `Bearer ${token}` }
            };

            try {
                const response = await fetch(api, options);
                const data = await response.json();
                if (response.ok) {
                    setValues({ ...allValues, jobsArr: data.jobs });
                }
            } catch (error) {
                console.log(error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchJobs();
    }, [allValues.userInput, allValues.empType, allValues.minPackage]);

    const onSearchJobs = (e) => {
        if (e.key === "Enter") {
            setValues({ ...allValues, userInput: e.target.value });
        }
    };

    const onChangeEmpType = (value, isChecked) => {
        if (isChecked) {
            setValues({ ...allValues, empType: [...allValues.empType, value] });
        } else {
            setValues({ ...allValues, empType: allValues.empType.filter((e) => e !== value) });
        }
    };

    const onChangeSalaryRange = (value) => {
        setValues({ ...allValues, minPackage: value });
    };

    return (
        <>
            <Header />
            <br />
            <div className="container my-container py-3">
                <div className="row ">
                    {/* FilterSection - On large screens show as sidebar, on small screens stack on top */}
                    <div className="col-12 col-md-4 mb-3">
                        <FilterSection
                            onChangeEmpType={onChangeEmpType}
                            onChangeSalaryRange={onChangeSalaryRange}
                        />
                    </div>

                    {/* Jobs Section */}
                    <div className="col-12 col-md-8">
                        <div className='my-search'>
                            <div className="">
                                <input
                                    onKeyUp={onSearchJobs}
                                    type="text"
                                    className="form-control mb-3 "
                                    placeholder="Search jobs by title, company or keywords..."
                                />
                            </div>
                        </div>

                        <ul style={{ listStyle: "none", padding: 0 }}>
                            {isLoading ? (
                                // Show skeleton loaders while loading
                                Array(5).fill(0).map((_, index) => (
                                    <SkeletonJobCard key={index} />
                                ))
                            ) : (
                                // Show actual jobs when data is loaded
                                allValues.jobsArr.map((e) => (
                                    <DisplayAllJobs key={e.id} jobsItems={e} />
                                ))
                            )}
                        </ul>

                        {/* Show message if no jobs found */}
                        {!isLoading && allValues.jobsArr.length === 0 && (
                            <div className="text-center py-5">
                                <h4>No jobs found</h4>
                                <p>Try adjusting your search or filter criteria</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Jobs;