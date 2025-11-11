import { useState } from "react";
import "./App.scss";
import Header from "./components/Header";
import ModelAddNew from "./components/ModelAddNew";
import TableUsers from "./components/TableUser";
import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";

function App() {
  const [isShowModelAddNew, setIsShowModelAddNew] = useState(false);
  const handleClose = () => {
    setIsShowModelAddNew(false);
  };

  return (
    <>
      <div className="app-container">
        <Header />
        <Container>
          <div className="my-3 add-new">
            <span>
              <b>List User:</b>
            </span>
            <button
              className="btn btn-success"
              onClick={() => setIsShowModelAddNew(true)}
            >
              Add New User
            </button>
          </div>
          <TableUsers />
        </Container>
        <ModelAddNew show={isShowModelAddNew} handleClose={handleClose} />
      </div>
    </>
  );
}

export default App;
