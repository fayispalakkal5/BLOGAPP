import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    title: "",
    content: "",
    img_url: "",
  });

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const addData = async () => {
    if (!inputs.title || !inputs.content || !inputs.img_url) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3001/add", inputs);
      alert(res.data.message);
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "90vh",
      }}
    >
      <Box sx={{ width: "500px", display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          placeholder="Title"
          name="title"
          value={inputs.title}
          onChange={inputHandler}
        />
        <TextField
          placeholder="Content"
          name="content"
          multiline
          rows={4}
          value={inputs.content}
          onChange={inputHandler}
        />
        <TextField
          placeholder="Image URL"
          name="img_url"
          value={inputs.img_url}
          onChange={inputHandler}
        />
        <Button variant="contained" color="secondary" onClick={addData}>
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default Add;