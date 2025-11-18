import { Button, Divider, Paper, Typography } from "@mui/material";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React from "react";
import { FaDownload } from "react-icons/fa";

const Preview = ({ resumeData }) => {
  const onDownloadClick = async () => {
    let paperElement = document.getElementById("paper");
    let paperCanvas = await html2canvas(paperElement, { scale: 2 });
    const doc = new jsPDF("p", "mm", "a4");
    let pdfWidth = doc.internal.pageSize.getWidth();
    let pdfHeight = (pdfWidth * paperCanvas.height) / paperCanvas.width;
    let imgData = paperCanvas.toDataURL("image/png");
    doc.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    doc.save("Resume.pdf");
  };

  return (
    <div className="container">
      <div className="text-end">
        <button onClick={onDownloadClick} className="btn btn-primary mb-2">
          <Typography>
            Download <FaDownload />
          </Typography>
        </button>
      </div>
      <Paper id="paper" className="p-5" elevation={6}>
        <Typography className="text-center" variant="h5">
          {resumeData.fullName}
        </Typography>
        <Typography color="blue" className="text-center">
          {resumeData.jobTitle}
        </Typography>
        <Typography className="text-center">
          {resumeData.phoneNumber} | {resumeData.email} | {resumeData.location}
        </Typography>
        <Typography className="text-center">
          <a target="_blank" href={resumeData.gitLink}>
            Github
          </a>{" "}
          |{" "}
          <a target="_blank" href={resumeData.linkedIn}>
            LinkedIn
          </a>{" "}
          |{" "}
          <a target="_blank" href={resumeData.portfolio}>
            Portfolio
          </a>
        </Typography>
        <Divider className="my-3">Summary</Divider>
        <Typography className="text-center" variant="p">
          {resumeData.summary}
        </Typography>
        <Divider className="my-3">Education</Divider>
        <Typography className="text-center m-3" variant="h6">
          {resumeData.course}
        </Typography>
        <Typography className="text-center">
          {resumeData.college} | {resumeData.university} | {resumeData.year}
        </Typography>
        <Divider className="my-3">Professional Experience</Divider>
        <Typography className="text-center m-3" variant="h6">
          {resumeData.job}
        </Typography>
        <Typography className="text-center m-3">
          {resumeData.company} | {resumeData.companyLocation} |{" "}
          {resumeData.duration}
        </Typography>
        <Divider className="my-3">Skills</Divider>
        <div className="d-flex justify-content-center mt-3 flex-wrap gap-2">
          {resumeData.skills.length > 0
            ? resumeData.skills.map((eachSkill) => (
                <Button variant="outlined">{eachSkill}</Button>
              ))
            : ""}
        </div>
      </Paper>
    </div>
  );
};

export default Preview;
