import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import React from "react";
import CreateNewShorten from "./CreateNewShorten";


const ShortenPopUp = ({ open, setOpen, refetch }) => {

  const handleClose = () => {
    setOpen(false);
  };


  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: {
      xs: "90%",
      sm: 500,
    },
    bgcolor: "background.paper",
    borderRadius: 2,
    boxShadow: 24,
    p: 4,
  };


  return (

    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >

      <Box sx={style}>

        <CreateNewShorten
          setOpen={setOpen}
          refetch={refetch}
        />

      </Box>

    </Modal>

  );

};


export default ShortenPopUp;