import React, { useState } from "react";
import StepperComponent from "../components/StepperComponent";
import Preview from "../components/Preview";

const Form = () => {
  const [resumeData, setResumeData] = useState({
    fullName: "",
    jobTitle: "",
    location: "",
    email: "",
    phoneNumber: "",
    gitLink: "",
    linkedIn: "",
    portfolio: "",
    course: "",
    college: "",
    university: "",
    year: "",
    job: "",
    company: "",
    companyLocation: "",
    duration: "",
    skills: [],
    summary: "",
  });

  return (
    <>
      <div className="row mx-3 mt-5 mb-5">
        <div className="col-12 col-md-6 py-5">
          <StepperComponent
            resumeData={resumeData}
            setResumeData={setResumeData}
          />
        </div>
        <div className="col-12 col-md-6">
          <Preview resumeData={resumeData} />
        </div>
      </div>
    </>
  );
};

export default Form;
