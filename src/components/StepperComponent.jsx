import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Stack, TextField } from "@mui/material";
import { addResume } from "../../services/allApi";
import Swal from "sweetalert2";

const StepperComponent = ({ resumeData, setResumeData }) => {
  const steps = [
    "Basic Information",
    "Contact Details",
    "Education details",
    "Work Experience",
    "Skills & Certifications",
    "Review & Submit",
  ];
  const [activeStep, setActiveStep] = React.useState(0);

  const [skill, setSkill] = React.useState("");

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const onAddClick = (skill) => {
    if (resumeData.skills.includes(skill)) {
      alert("Skill Already Added");
    } else {
      setResumeData({ ...resumeData, skills: [...resumeData.skills, skill] });
      console.log(resumeData.skills);
    }
  };

  const createResume = async () => {
    let values = Object.values(resumeData);
    if (values.includes("") || values.includes([])) {
      Swal.fire({
        title: "Error",
        text:"Please fill the form",
        icon: "error",
      });
    } else {
     try {
       let apiResponse = await addResume(resumeData);
       if(apiResponse.status==201){
         Swal.fire({
           title: "Success",
           text: "Successfully Created Resume",
           icon: "success",
         });
       }
       else{
        Swal.fire({
          title: "Error",
          text: "Error occured while calling API",
          icon: "error",
        });
       }
     } catch (error) {
       Swal.fire({
         title: "Error",
         text: "Error occured while calling API",
         icon: "error",
       });
     }
    }
  };

  const displayForm = (currentStep) => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <Typography variant="h4">Personal Details</Typography>
            <TextField
              id="full_name"
              label="Full Name"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, fullName: e.target.value })
              }
              value={resumeData.fullName}
            />
            <TextField
              id="job_title"
              label="Job Title"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, jobTitle: e.target.value })
              }
              value={resumeData.jobTitle}
            />
            <TextField
              id="location"
              label="Location"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, location: e.target.value })
              }
              value={resumeData.location}
            />
          </>
        );
      case 1:
        return (
          <>
            <Typography variant="h4">Contact Details</Typography>
            <TextField
              id="email"
              label="Email"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, email: e.target.value })
              }
              value={resumeData.email}
            />
            <TextField
              id="phone"
              label="Phone Number"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, phoneNumber: e.target.value })
              }
              value={resumeData.phoneNumber}
            />
            <TextField
              id="gitLink"
              label="Github Profile Link"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, gitLink: e.target.value })
              }
              value={resumeData.gitLink}
            />
            <TextField
              id="linkedIn"
              label="LinkedIn Profile Link"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, linkedIn: e.target.value })
              }
              value={resumeData.linkedIn}
            />
            <TextField
              id="portfolio"
              label="Portfolio Link"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, portfolio: e.target.value })
              }
              value={resumeData.portfolio}
            />
          </>
        );
      case 2:
        return (
          <>
            <Typography variant="h4">Education Details</Typography>
            <TextField
              id="course"
              label="Course Name"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, course: e.target.value })
              }
              value={resumeData.course}
            />
            <TextField
              id="college"
              label="College Name"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, college: e.target.value })
              }
              value={resumeData.college}
            />
            <TextField
              id="university"
              label="University"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, university: e.target.value })
              }
              value={resumeData.university}
            />
            <TextField
              id="passout"
              label="Year of Passout"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, year: e.target.value })
              }
              value={resumeData.year}
            />
          </>
        );
      case 3:
        return (
          <>
            <Typography variant="h4">Work Experience</Typography>
            <TextField
              id="job"
              label="Job or Internship"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, job: e.target.value })
              }
              value={resumeData.job}
            />
            <TextField
              id="company"
              label="Company Name"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, company: e.target.value })
              }
              value={resumeData.company}
            />
            <TextField
              id="jobLocation"
              label="Location"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  companyLocation: e.target.value,
                })
              }
              value={resumeData.companyLocation}
            />
            <TextField
              id="duration"
              label="Duration"
              variant="standard"
              className="w-100"
              onChange={(e) =>
                setResumeData({ ...resumeData, duration: e.target.value })
              }
              value={resumeData.duration}
            />
          </>
        );
      case 4:
        return (
          <>
            <Typography variant="h4">Skills</Typography>
            <TextField
              id="skill"
              label="Add Skill"
              variant="standard"
              className="w-100 mb-3"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
            />
            <Button
              sx={{ width: "10%" }}
              onClick={() => {
                onAddClick(skill);
                setSkill("");
              }}
              variant="contained"
            >
              Add
            </Button>
            <Typography className="my-3" variant="h6">
              Suggestions
            </Typography>
            <Stack direction={"row"} spacing={2}>
              <Button onClick={() => onAddClick("React")} variant="outlined">
                React
              </Button>
              <Button onClick={() => onAddClick("Express")} variant="outlined">
                Express
              </Button>
              <Button onClick={() => onAddClick("Node JS")} variant="outlined">
                Node JS
              </Button>
              <Button onClick={() => onAddClick("Mongo DB")} variant="outlined">
                Mongo DB
              </Button>
              <Button
                onClick={() => onAddClick("JavaScript")}
                variant="outlined"
              >
                JavaScript
              </Button>
            </Stack>
          </>
        );
      case 5:
        return (
          <>
            <Typography variant="h4">Professional Summary</Typography>
            <TextField
              id="summary"
              label="Write a short summary of yourself"
              variant="standard"
              className="w-100"
              rows={"5"}
              multiline
              onChange={(e) =>
                setResumeData({ ...resumeData, summary: e.target.value })
              }
              value={resumeData.summary}
            />
          </>
        );
    }
  };

  return (
    <Box className="container" sx={{ width: "100%" }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          return (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <div className="d-flex flex-column gap-3">
            {displayForm(activeStep)}
          </div>

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            {activeStep === steps.length - 1 ? (
              <Button onClick={createResume}>Finish</Button>
            ) : (
              <Button onClick={handleNext}>Next</Button>
            )}
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
};

export default StepperComponent;
