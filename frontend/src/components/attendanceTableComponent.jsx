import React from "react";
import { Table, Form, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { postAttendance } from "../actions/attendanceActions";
import { Link } from "react-router-dom";

const AttendanceTableComponent = ({
  students,
  attendanceMap,
  setAttendanceMap,
  attendance,
  roomNo,
}) => {
  const dispatch = useDispatch();

  const updateAttendance = () => {
    // room numbers
    let roomData = attendance ? [...attendance.roomNo] : [roomNo];

    if (attendance && !attendance.roomNo.includes(roomNo)) {
      roomData.push(roomNo);
    }

    // student details
    let detailsData = attendance ? { ...attendance.details } : {};

    students.forEach((student) => {
      detailsData[student._id] = {
        name: student.name,
        contact: student.contact,
        roomNo: student.roomNo,
      };
    });

    dispatch(
      postAttendance({
        roomNo: roomData,
        details: detailsData,
        data: attendanceMap,
      })
    );
  };

  return (
    <>
      <Table striped bordered hover responsive className="table-sm">
        <thead>
          <tr>
            <th>NAME</th>
            <th>Attendance</th>
            <th>STATUS</th>
            <th>CONTACT</th>
            <th>CITY</th>
          </tr>
        </thead>

        <tbody>
          {students &&
            students.map((student) => (
              <tr key={student._id}>
                <td>
                  <Link to={`/student/${student._id}`}>{student.name}</Link>
                </td>

                <td>
                  <Form>
                    <Form.Group controlId="status">
                      <Form.Control
                        as="select"
                        size="sm"
                        defaultValue={attendanceMap[student._id]}
                        onChange={(e) =>
                          setAttendanceMap((prev) => ({
                            ...prev,
                            [student._id]: e.target.value,
                          }))
                        }
                      >
                        <option>Hostel</option>
                        <option>Home</option>
                        <option>outside</option>
                      </Form.Control>
                    </Form.Group>
                  </Form>
                </td>

                <td>
                  <span
                    style={{
                      color:
                        student.status === "Outside"
                          ? "red"
                          : student.status === "Home"
                          ? "blue"
                          : "black",
                    }}
                  >
                    {student.status}
                  </span>
                </td>

                <td>
                  <a href={`tel:${student.contact}`}>{student.contact}</a>
                </td>

                <td>{student.city}</td>
              </tr>
            ))}
        </tbody>
      </Table>

      <Button variant="success" onClick={updateAttendance}>
        Update Attendance
      </Button>
    </>
  );
};

export default AttendanceTableComponent;
