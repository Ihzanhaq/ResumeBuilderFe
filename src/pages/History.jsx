import React, { useEffect, useState } from "react";
import { deleteResume, getResume, patchResume } from "../../services/allApi";
import Swal from "sweetalert2";
import Preview from "../components/Preview";
import { BiEdit, BiTrash } from "react-icons/bi";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { TextField } from "@mui/material";

const History = () => {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [editData, setEditData] = useState({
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
  const handleClose = () => setOpen(false);
  useEffect(() => {
    getAllResume();
  }, []);

  const getAllResume = async () => {
    try {
      let apiResponse = await getResume();
      if (apiResponse.status == 200) {
        setData(apiResponse.data);
      } else {
        Swal.fire({
          title: "Error",
          text: "Error occured while calling API",
          icon: "error",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onDeleteClick = async (id) => {
    let apiResponse = await deleteResume(id);
    try {
      if (apiResponse.status == 200) {
        Swal.fire({
          title: "Success",
          text: "Successfully Deleted",
          icon: "success",
        });
        getAllResume();
      } else {
        Swal.fire({
          title: "Error",
          text: "Error occured while Deleting",
          icon: "error",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onEditClick = async () => {
    let apiResponse = await patchResume(editData.id, editData);
    try {
      if (apiResponse.status == 200) {
        Swal.fire({
          title: "Success",
          text: "Successfully Updated",
          icon: "success",
        });
        getAllResume();
        setOpen(false);
      } else {
        Swal.fire({
          title: "Error",
          text: "Error occured while Updating",
          icon: "error",
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onAddClick = (skillInput) => {
    if (editData.skills.includes(skillInput)) {
      alert("Skill Already Added");
      setSkillInput("");
    } else {
      setEditData({ ...editData, skills: [...editData.skills, skillInput] });
      setSkillInput("");
    }
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 800,
    bgcolor: "background.paper",
    borderRadius: "10px",
    boxShadow: 24,
    maxHeight: "90vh",
    overflowY: "auto",
    p: 4,
  };

  return (
    <div className="container">
      {data.length > 0 ? (
        <div className="row">
          {data?.map((eachResume) => (
            <div className="col-6 my-3 p-3 border border-2 border-dark-subtle rounded-2 ">
              <div className="position-absolute ms-3">
                <button
                  onClick={() => {
                    setOpen(true);
                    setEditData(eachResume);
                  }}
                  className="btn btn-warning me-2 "
                >
                  <BiEdit />
                </button>
                <button
                  onClick={() => onDeleteClick(eachResume.id)}
                  className="btn btn-danger"
                >
                  <BiTrash />
                </button>
              </div>
              <Preview resumeData={eachResume} />
            </div>
          ))}
        </div>
      ) : (
        <h1 className="text-center p-5">No Resume Added</h1>
      )}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Resume
          </Typography>
          <div className="row">
            <div className="col-6">
              <TextField
                id="full_name"
                label="Full Name"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, fullName: e.target.value })
                }
                value={editData.fullName}
              />
              <TextField
                id="job_title"
                label="Job Title"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, jobTitle: e.target.value })
                }
                value={editData.jobTitle}
              />
              <TextField
                id="Location"
                label="Location"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, location: e.target.value })
                }
                value={editData.location}
              />
              <TextField
                id="email"
                label="Email"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
                value={editData.email}
              />
              <TextField
                id="phone"
                label="Phone Number"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, phoneNumber: e.target.value })
                }
                value={editData.phoneNumber}
              />
              <TextField
                id="github"
                label="Github Profile Link"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, gitLink: e.target.value })
                }
                value={editData.gitLink}
              />
              <TextField
                id="linkedIn"
                label="Linked Profile Link"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, linkedIn: e.target.value })
                }
                value={editData.linkedIn}
              />
              <TextField
                id="portfolio"
                label="Portfolio Link"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, portfolio: e.target.value })
                }
                value={editData.portfolio}
              />
              <TextField
                id="course"
                label="Course Name"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, course: e.target.value })
                }
                value={editData.course}
              />
            </div>
            <div className="col-6">
              <TextField
                id="college"
                label="College Name"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, college: e.target.value })
                }
                value={editData.college}
              />
              <TextField
                id="university"
                label="University"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, university: e.target.value })
                }
                value={editData.university}
              />
              <TextField
                id="yop"
                label="Year of Passing"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, year: e.target.value })
                }
                value={editData.year}
              />
              <TextField
                id="job"
                label="Job or Internship"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, job: e.target.value })
                }
                value={editData.job}
              />
              <TextField
                id="company"
                label="Company Name"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, company: e.target.value })
                }
                value={editData.company}
              />
              <TextField
                id="companyLoc"
                label="Company Location"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, companyLocation: e.target.value })
                }
                value={editData.companyLocation}
              />
              <TextField
                id="duration"
                label="Duration"
                variant="standard"
                className="w-100"
                onChange={(e) =>
                  setEditData({ ...editData, duration: e.target.value })
                }
                value={editData.duration}
              />
              <TextField
                id="summary"
                label="Write a short summary of yourself"
                variant="standard"
                className="w-100"
                rows={"5"}
                multiline
                onChange={(e) =>
                  setEditData({ ...editData, summary: e.target.value })
                }
                value={editData.summary}
              />
              <h4 className="mt-3">Skills</h4>
              <div className="d-flex justify-content-center my-3 flex-wrap gap-2">
                {editData.skills.length > 0
                  ? editData.skills.map((eachSkill) => (
                      <Button variant="contained">{eachSkill}</Button>
                    ))
                  : ""}
              </div>
              <TextField
                id="skill"
                label="Add Skill"
                variant="standard"
                className="w-75"
                onChange={(e) => setSkillInput(e.target.value)}
                value={skillInput}
              />
              <button
                onClick={() => onAddClick(skillInput)}
                className="btn btn-primary m-2"
              >
                Add
              </button>
              <div className="mt-3 float-end">
                <Button onClick={() => setOpen(false)} variant="text">
                  Close
                </Button>
                <Button onClick={() => onEditClick()} variant="text">
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  );
};

export default History;
