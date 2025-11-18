import { Button, Card, Typography } from "@mui/material";
import React from "react";
import { FaFileDownload } from "react-icons/fa";
import { IoDocumentText } from "react-icons/io5";
import { Link } from "react-router-dom";

const ResumeGenerator = () => {
  return (
    <div className="text-center">
      <Typography variant="h4" sx={{ mt: "100px", fontWeight: "bold" }}>
        Create a job winning Resume in minutes
      </Typography>
      <div className="d-flex justify-content-evenly p-5">
        <Card
          className="d-flex justify-content-center align-items-center flex-column gap-2"
          sx={{ width: "35%", height: "280px" }}
          variant="outlined p-5 shadow"
        >
          <IoDocumentText className="fs-1 text-primary" />
          <Typography variant="h5">Add your information</Typography>
          <Typography variant="p">
            Add pre-written examples to each section
          </Typography>
          <Typography variant="h6">Step 1</Typography>
        </Card>
        <Card
          className="d-flex justify-content-center align-items-center flex-column gap-2"
          sx={{ width: "35%", height: "280px" }}
          variant="outlined p-5 shadow"
        >
          <FaFileDownload className="fs-1 text-danger" />
          <Typography variant="h5">Download your Resume</Typography>
          <Typography variant="p">
            Download and start applying
          </Typography>
          <Typography variant="h6">Step 2</Typography>
        </Card>
      </div>
      <Link to={'/form'}>
        <Button variant="contained" className="bg mb-5">LETS START</Button>
      </Link>
    </div>
  );
};

export default ResumeGenerator;
