import React, { useEffect } from "react";
import { Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Message from "../components/message";
import Loader from "../components/loader";
import Paginate from "../components/paginate";
import { listStudents } from "../actions/studentActions";
import { Link } from "react-router-dom";

const StudentsTableView = ({ keyword, pageNumber }) => {
  const dispatch = useDispatch();

  const studentsList = useSelector((state) => state.studentsList);
  const { loading, error, students, page, pages } = studentsList;
  useEffect(() => {
  if (!students) {
    dispatch(listStudents(keyword, pageNumber));
  }
}, [dispatch, keyword, pageNumber, students]);
return (
    <>
      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <>
          <Table className="student-table" responsive>
            <thead>
              <tr>
                <th>Stream</th>
                <th>NAME</th>
                <th>STATUS</th>
                <th>CONTACT</th>
                <th>ROOM NO</th>
                <th>CITY</th>
                <th>Aadhaar Card</th>
                <th>Image</th>
              </tr>
            </thead>
          <tbody>
  {students.map((student) => (
    <tr key={student._id}>
      <td>{student.category}</td>
      <td>
        <Link to={`/student/${student._id}`}>{student.name}</Link>
      </td>
      <td className={`status ${student.status?.toLowerCase() || "unknown"}`}>
        {student.status || "Unknown"}
      </td>
      <td>
        <a href={`tel:${student.contact}`}>{student.contact}</a>
      </td>
      <td>{student.roomNo}</td>
      <td>{student.city}</td>
     <td>
  {student.aadhaarImage ? (
    <img
      src={student.aadhaarImage}
      alt={`${student.name} Aadhaar`}
      width="50"
      height="50"
      style={{ borderRadius: "5px" }}
    />
  ) : (
    "No Aadhaar Image"
  )}
</td> <td>
        {student.image ? (
          <img
            src={typeof student.image === "string" ? student.image : student.image?.url}
            alt={student.name}
            width="50"
            height="50"
            style={{ borderRadius: "5px" }}
          />
        ) : (
          "No Image"
        )}
      </td>
    </tr>
  ))}
</tbody>
</Table>
          <Paginate pages={pages} page={page} isAdmin={true} />
        </>
      )}

      {/* Internal CSS */}
      <style>
        {`
          .student-table {
            width: 100%;
            border-collapse: collapse;
            font-family: Arial, sans-serif;
            font-size: 14px;
            text-align: center;
            margin-bottom: 20px;
          }

          .student-table th, .student-table td {
            border: 1px solid #ddd;
            padding: 12px 15px;
          }

          .student-table th {
            background-color: #343a40;
            color: white;
            font-weight: bold;
          }

          .student-table tr:nth-child(even) {
            background-color: #f2f2f2;
          }

          .student-table tr:hover {
            background-color: #d1ecf1;
          }

          .student-table td a {
            color: #007bff;
            text-decoration: none;
          }

          .student-table td a:hover {
            text-decoration: underline;
          }

          /* Status colors */
          .status.home {
            color: blue;
            font-weight: bold;
          }
          .status.outside {
            color: red;
            font-weight: bold;
          }
          .status.unknown {
            color: black;
            font-weight: bold;
          }
        `}
      </style>
    </>
  );
};


export default StudentsTableView;
