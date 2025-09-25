import { useEffect, useState } from 'react';
import './index.css';
import Cookies from 'js-cookie';

const empTypeArr = [
    {
        id: "FULLTIME",
        title: "Full Time"
    },
    {
        id: "PARTTIME",
        title: "Part Time"
    },
    {
        id: "INTERNSHIP",
        title: "Internship"
    },
    {
        id: "FREELANCE",
        title: "Freelance"
    }
]

const salaryRangesList = [
    {
        salaryRangeId: '1000000',
        label: '10 LPA and above',
    },
    {
        salaryRangeId: '2000000',
        label: '20 LPA and above',
    },
    {
        salaryRangeId: '3000000',
        label: '30 LPA and above',
    },
    {
        salaryRangeId: '4000000',
        label: '40 LPA and above',
    },
]

const FilterSection = (prop) => {

    const [allvalues, setValues] = useState({
        profileDetails: {},
        isLoading: true
    });

    const { onChangeEmpType, onChangeSalaryRange } = prop;

    const token = Cookies.get("myToken");

    useEffect(() => {

        const getprofileDetails = async () => {

            const api = "https://apis.ccbp.in/profile";

            const options = {
                method: "Get",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            try {

                const response = await fetch(api, options);

                const data = await response.json();

                if (response.ok === true) {
                    setValues({ ...allvalues, profileDetails: data.profile_details, isLoading: false })
                }
            } catch (error) {
                console.log(error);
                setValues({ ...allvalues, isLoading: false })
            }
        }
        getprofileDetails();
    }, []);

    const onChangeEmp = (e) => {
        onChangeEmpType(e.target.value, e.target.checked);
    };

    const onchangeSalary = (e) => {
        onChangeSalaryRange(e.target.value);
    };


    const displayEmpType = (each) => {
        const { id, title } = each;

        return (

            <li style={{ listStyle: "none" }} key={each.id}>
                <input type="checkbox" name="" id={each.id} className='mr-3' value={each.id} onChange={onChangeEmp} />
                <label htmlFor={each.id}>{title}</label>
            </li>

        )
    }

    const renderSalaryRangesTypes = (each) => {

        const { salaryRangeId, label } = each;

        return (
            <li style={{ listStyle: "none" }} key={each.salaryRangeId}>
                <input type="radio" name="salaryRanges" id={`salary-${each.salaryRangeId}`} className='mr-3' value={each.salaryRangeId} onChange={onchangeSalary} />
                <label htmlFor={`salary-${each.salaryRangeId}`}>{label}</label>
            </li>
        )
    };

    const renderProfileDetails = () => {
        return (

            <div className='profile-details-container'>
                <img src={allvalues.profileDetails.profile_image_url} alt="profile" className="profile-image" />
                <h1 className="profile-name text-secondary">{allvalues.profileDetails.name}</h1>
                <br />
                <p className="profile-bio text-secondary">{allvalues.profileDetails.short_bio}</p>
            </div>
        )
    }

    return (
        <div className='main-filter-cont'>
            <br />

            {allvalues.isLoading ? (
                <p>Loading profile...</p>
            ) : (
                renderProfileDetails()
            )}

            <hr />

            <h2>Type of Employment</h2><br />
            <ul>
                {
                    empTypeArr.map(each => displayEmpType(each))
                }
            </ul>
            <hr />
            <h2>Salary Ranges</h2><br />
            <ul>
                {
                    salaryRangesList.map(each => renderSalaryRangesTypes(each))
                }
            </ul>
        </div>
    )
};

export default FilterSection;