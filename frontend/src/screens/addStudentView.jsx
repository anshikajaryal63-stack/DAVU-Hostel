import React, { useState, useEffect } from "react";
import { Button, Form } from "react-bootstrap";
import { Link, useHistory } from "react-router-dom";
import FormContainer from "../components/formContainer";
import { useDispatch, useSelector } from "react-redux";
import { addStudent, updateStudent } from "../actions/studentActions";
import Loading from "../components/loader.jsx";
import Message from "../components/message.jsx";
import { STUDENT_UPDATE_RESET } from "../constants/studentConstant";
import Loader from "../components/loader";

const AddStudentView = () => {
  const history = useHistory();

  // Internal CSS Styles
  const styles = {
    container: {
      backgroundColor: "#f8f9fa",
      padding: "25px",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      marginTop: "20px",
    },
    heading: {
      textAlign: "center",
      marginBottom: "20px",
      fontWeight: "bold",
    },
    label: {
      fontWeight: "600",
    },
    input: {
      borderRadius: "6px",
      padding: "10px",
      border: "1px solid #ced4da",
      marginBottom: "10px",
    },
    button: {
      width: "100%",
      padding: "10px",
      marginTop: "15px",
      fontSize: "16px",
      fontWeight: "600",
    },
  };

  const [isEdit, setIsEdit] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [contact, setContact] = useState("");
  const [fatherContact, setFatherContact] = useState("");
  const [image, setImage] = useState("");
  const [roomNo, setRoomNo] = useState("");
  const [blockNo, setBlockNo] = useState("");
  const [status, setStatus] = useState("Hostel");
  const [aadhaarImage, setAadhaarImage] = useState("");



  const dispatch = useDispatch();
  const studentAdd = useSelector((state) => state.studentAdd);
  const { loading, error, success } = studentAdd;
  const studentUpdate = useSelector((state) => state.studentUpdate);
  const {
    loading: loadingUpdate,
    error: errorUpdate,
    success: successUpdate,
  } = studentUpdate;

// In your useEffect
useEffect(() => {
  if (successUpdate) {
    dispatch({ type: STUDENT_UPDATE_RESET });
    history.push("/");
  }
  if (history.location.state && history.location.state.studentProps) {
    setIsEdit(true);
    const student = history.location.state.studentProps;

    setName(student.name || "");
    setAddress(student.address || "");
    setCategory(student.category || "");
    setCity(student.city || "");
    setContact(student.contact || "");
    setFatherContact(student.fatherContact || "");
    // Convert image object to URL string if needed
    setImage(typeof student.image === "string" ? student.image : student.image?.url || "");
    setRoomNo(student.roomNo || "");
    setBlockNo(student.blockNo || "");
    setStatus(student.status || "Hostel");
  }
  if (success) {
    history.push("/");
  }
}, [dispatch, history, success, successUpdate]);

  const submitHandler = () => {
    if (isEdit) {
      const id = history.location.state.studentProps._id;
      dispatch(
        updateStudent({
          _id: id,
          name,
          address,
          category,
          city,
          contact,
          fatherContact,
          image,
          roomNo,
          blockNo,
          status,
          aadhaarImage,
        })
      );
    } else {
      dispatch(
        addStudent({
          name,
          address,
          category,
          city,
          contact,
          fatherContact,
          image,
          roomNo,
          blockNo,
          status,
          aadhaarImage,
        })
      );
    }
  };

  return (
    <>
      <Link to="/" className="btn btn-light my-3">
        Go Back
      </Link>

      {loading || loadingUpdate ? (
        <Loader />
      ) : (
        <>
          {errorUpdate && <Message variant="danger">{errorUpdate}</Message>}
          <FormContainer>
            <div style={styles.container}>
              <h1 style={styles.heading}>
                {isEdit ? "Edit Student" : "Add Student"}
              </h1>

              {loading && <Loading />}
              {error && <Message variant="danger">{error}</Message>}

              {/* NAME */}
              <Form.Group controlId="name">
                <Form.Label style={styles.label}>Name</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="text"
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>

              {/* STATUS */}
              <Form.Group controlId="status">
                <Form.Label style={styles.label}>Status</Form.Label>
                <Form.Control
                  style={styles.input}
                  as="select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  {["Hostel", "Outside", "Home"].map((x) => (
                    <option key={x} value={x}>
                      {x}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>

              {/* ADDRESS */}
              <Form.Group controlId="address">
                <Form.Label style={styles.label}>Address</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="text"
                  placeholder="Enter address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </Form.Group>

              {/* CITY */}
              <Form.Group controlId="city">
                <Form.Label style={styles.label}>City</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="text"
                  placeholder="Enter city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </Form.Group>

              {/* CONTACT */}
              <Form.Group controlId="contact">
                <Form.Label style={styles.label}>Contact</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="number"
                  placeholder="Enter phone number"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </Form.Group>

              {/* FATHER CONTACT */}
              <Form.Group controlId="fatherContact">
                <Form.Label style={styles.label}>Father Contact</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="number"
                  placeholder="Enter father phone number"
                  value={fatherContact}
                  onChange={(e) => setFatherContact(e.target.value)}
                />
              </Form.Group>

              {/* ROOM NO */}
              <Form.Group controlId="roomNo">
                <Form.Label style={styles.label}>Room No</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="text"
                  placeholder="Enter room no"
                  value={roomNo}
                  onChange={(e) => setRoomNo(e.target.value)}
                />
              </Form.Group>

              {/* BLOCK NO */}
              <Form.Group controlId="blockNo">
                <Form.Label style={styles.label}>Block Number</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="text"
                  placeholder="Enter block no"
                  value={blockNo}
                  onChange={(e) => setBlockNo(e.target.value)}
                />
              </Form.Group>

              {/* IMAGE */}
              <Form.Group>
                <Form.Label style={styles.label}>Image URL</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="text"
                  placeholder="Enter image url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
              </Form.Group>

              {/* CATEGORY */}
              <Form.Group controlId="category">
                <Form.Label style={styles.label}>Category</Form.Label>
                <Form.Control
                  style={styles.input}
                  type="text"
                  placeholder="Enter stream"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </Form.Group>
              <Form.Group controlId="aadhaarImage">
  <Form.Label style={styles.label}>Aadhaar Card Image URL</Form.Label>
  <Form.Control
    style={styles.input}
    type="text"
    placeholder="Enter Aadhaar card image URL"
    value={aadhaarImage}
    onChange={(e) => setAadhaarImage(e.target.value)}
  />
</Form.Group>

              <Button
                type="submit"
                variant="primary"
                onClick={submitHandler}
                style={styles.button}
              >
                {isEdit ? "Update" : "Add Student"}
              </Button>
            </div>
          </FormContainer>
        </>
      )}
    </>
  );
};

export default AddStudentView;
