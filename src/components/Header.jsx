import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { PiSuitcaseSimpleFill } from "react-icons/pi";
import { Link } from "react-router-dom";
import { Tooltip } from "@mui/material";
import '../styles/Home.css'

const Header = () => {
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" className="bg">
          <Toolbar>
            <Link to={'/'}>
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                aria-label="menu"
                sx={{ mr: 2,color:"white" }}
              >
                <PiSuitcaseSimpleFill />
              </IconButton>
            </Link>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Resume Builder
            </Typography>
            <Link to={"/history"}>
              <Button
                sx={{ borderColor: "white", color: "white",mr:"10px" }}
                variant="text"
                className="bg"
              >
                History
              </Button>
              <Tooltip
                title=" Our Resume Builder is designed to help individuals create
                  professional, well-structured resumes with ease. We focus on
                  simplicity, customization, and modern design, ensuring that
                  every user can highlight their skills, experience, and
                  achievements effectively. Whether you’re a student, a fresher,
                  or a working professional, our tool provides an effortless way
                  to craft a resume that stands out."
                placement="bottom"
              >
                <Button
                  sx={{  color: "white" }}
                  variant="text"
                  className="bg"
                >
                  About
                </Button>
              </Tooltip>
            </Link>
          </Toolbar>
        </AppBar>
      </Box>
    </div>
  );
};

export default Header;
