import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Row, Col, Button, Modal, Form } from "react-bootstrap";
import DatePicker from "react-datepicker";
import { useDispatch, useSelector } from "react-redux";
import "react-datepicker/dist/react-datepicker.css";
import {
  deleteAttendanceByDate,
  getAnalysisByDate,
} from "../actions/attendanceActions";
import AnalysisComponent from "../components/analysisComponent";
import Loading from "../components/loader";
import Message from "../components/message";

const AnalysisView = () => {
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [days, setDays] = useState(0);
  const [idList, setIdList] = useState([]);
  const [startDate, setStartDate] = useState(new Date());

  const attendanceAnalysis = useSelector((state) => state.attendanceAnalysis);
  const { attendance } = attendanceAnalysis;

  const attendanceDelete = useSelector((state) => state.attendanceDelete);
  const {
    loading: loadingDelete,
    success: successDelete,
    error: errorDelete,
  } = attendanceDelete;

  useEffect(() => {
    if (attendance) {
      var temp = idList;
      Object.entries(attendance.details).map((at) => {
        temp.push(at[0]);
      });

      setIdList(temp);
    } else {
      dispatch(getAnalysisByDate(startDate.toString().substring(0, 15)));
    }
  }, [attendance, dispatch]);

  const changeDate = (date) => {
    dispatch(getAnalysisByDate(date.toString().substring(0, 15)));
    setStartDate(date);
  };

  const showModal = () => setModal(true);
  const closeModal = () => setModal(false);

  const startDelete = () => {
    setModal(false);
    dispatch(deleteAttendanceByDate(days));
  };

  return (
    <>
      <div className="analysis-header">
        <Link to="/" className="back-btn">
          Go Back
        </Link>

        <Button variant="outline-danger" size="sm" onClick={showModal}>
          Delete Attendance
        </Button>
      </div>

      {loadingDelete && <Loading />}
      {errorDelete && <Message variant="danger">{errorDelete}</Message>}
      {successDelete && <Message variant="success">Attendance Deleted</Message>}

      <Col className="analysis-container">
        <Row className="analysis-date-row">
          <Col>
            <div className="analysis-date-text">Analysis for</div>
            <strong className="analysis-date">
              {startDate.toISOString().substring(0, 10)}
            </strong>
          </Col>

          <Col>
            <DatePicker
              selected={startDate}
              onChange={(date) => changeDate(date)}
              className="date-picker"
            />
          </Col>
        </Row>

        <Modal show={modal} animation={true} onHide={closeModal}>
          <Modal.Header closeButton>
            <Modal.Title>Enter Number of Days to Delete</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form>
              <Form.Group controlId="days">
                <Form.Label>Enter No. of Days</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Enter days"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                />
              </Form.Group>
            </Form>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={closeModal}>
              Close
            </Button>
            <Button variant="outline-danger" onClick={startDelete}>
              Delete
            </Button>
          </Modal.Footer>
        </Modal>

        {<AnalysisComponent />}
      </Col>

      {/* INTERNAL CSS */}
      <style>
        {`
          .analysis-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 15px 0;
          }

          .back-btn {
            background-color: #f8f9fa;
            padding: 6px 12px;
            border-radius: 5px;
            border: 1px solid #ccc;
            text-decoration: none;
            color: #000;
            transition: 0.3s;
          }

          .back-btn:hover {
            background-color: #e2e6ea;
          }

          .analysis-container {
            padding: 20px;
            background: #ffffff;
            border-radius: 12px;
            box-shadow: 0 0 12px rgba(0,0,0,0.1);
            margin-top: 10px;
          }

          .analysis-date-row {
            margin-bottom: 20px;
            display: flex;
            align-items: center;
          }

          .analysis-date-text {
            font-size: 16px;
            color: #555;
          }

          .analysis-date {
            font-size: 18px;
            color: #000;
          }

          .date-picker {
            padding: 8px 12px;
            border-radius: 6px;
            border: 1px solid #888;
            width: 160px;
          }

          .date-picker:focus {
            outline: none;
            border-color: #007bff;
            box-shadow: 0 0 4px rgba(0,123,255,0.5);
          }

          /* Modal Styling */
          .modal-content {
            border-radius: 10px !important;
          }

          .modal-header {
            background: #f8f9fa;
          }

          .modal-title {
            font-weight: bold;
          }

          .modal-footer button {
            min-width: 90px;
          }
        `}
      </style>
    </>
  );
};

export default AnalysisView;
