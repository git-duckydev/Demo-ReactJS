import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { Modal } from "react-bootstrap";
import { Form } from "react-bootstrap";
import { putUpdateUser } from "../services/UserService";
import { toast } from "react-toastify";

const ModelEdit = (props) => {
  const { show, handleClose, dataUserEdit, handleEditUserFromModel } = props;
  const [name, setName] = useState("");
  const [job, setJob] = useState("");
  const [id, setId] = useState("");

  //console.log("check res data edit user>>", dataUserEdit);

  useEffect(() => {
    if (show) {
      setName(dataUserEdit.first_name);
      setId(dataUserEdit.id);
    }
  }, [dataUserEdit]);

  const handleEditUser = async () => {
    let res = await putUpdateUser(name, job, id);
    if (res && res.updatedAt) {
      //sucess
      toast.success("User is Updated sucess");
      console.log(res);
      handleClose();
      handleEditUserFromModel({ first_name: name, id: id });
    } else {
      //erorr
      console.log("Error");
    }
  };

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Job</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Job"
              value={job}
              onChange={(event) => setJob(event.target.value)}
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => handleEditUser()}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ModelEdit;
