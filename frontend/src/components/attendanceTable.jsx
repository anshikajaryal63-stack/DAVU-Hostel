import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Loading from "./loader";
import Message from "./message";
import AttendanceTableComponent from "./attendanceTableComponent";

const AttendanceTable = ({ roomNo }) => {
  const [attendanceMap, setAttendanceMap] = useState({});

  const getStudentsByRoomNo = useSelector((state) => state.getStudentsByRoomNo);
  const { loading, error, students, attendance } = getStudentsByRoomNo;

  const attendanceDataEnter = useSelector((state) => state.attendanceDataEnter);
  const {
    loading: loadingAttendance,
    error: errorAttendance,
  } = attendanceDataEnter;

  useEffect(() => {
    if (!students) return;

    const newMap = {};

    students.forEach((student) => {
      if (attendance?.data?.[student._id]) {
        newMap[student._id] = attendance.data[student._id];
      } else {
        newMap[student._id] = "Hostel";
      }
    });

    setAttendanceMap(newMap);
  }, [students, attendance]);

  return (
    <>
      {error && <Message variant="danger">{error}</Message>}

      {loading || loadingAttendance ? (
        <div className="attendance-loader">
          <Loading />
        </div>
      ) : (
        <>
          {errorAttendance && (
            <Message variant="danger">{errorAttendance}</Message>
          )}

          {students && (
            <div className="attendance-wrapper">
              <AttendanceTableComponent
                students={students}
                attendanceMap={attendanceMap}
                setAttendanceMap={setAttendanceMap}
                attendance={attendance}
                roomNo={roomNo}
              />
            </div>
          )}
        </>
      )}

      {/* INTERNAL CSS */}
      <style>
        {`
          .attendance-wrapper {
            margin-top: 20px;
            padding: 15px;
            background: #ffffff;
            border-radius: 10px;
            box-shadow: 0px 0px 12px rgba(0,0,0,0.1);
          }

          .attendance-loader {
            text-align: center;
            padding: 20px;
          }

          /* Generic table styling (this will apply to table inside AttendanceTableComponent) */
          .attendance-wrapper table {
            width: 100%;
            border-collapse: collapse;
            font-family: Arial, sans-serif;
            margin-top: 10px;
          }

          .attendance-wrapper th,
          .attendance-wrapper td {
            border: 1px solid #ddd;
            padding: 12px 10px;
            text-align: center;
          }

          .attendance-wrapper th {
            background-color: #343a40;
            color: white;
            font-weight: bold;
          }

          .attendance-wrapper tr:nth-child(even) {
            background-color: #f8f9fa;
          }

          .attendance-wrapper tr:hover {
            background-color: #eaf3ff;
          }

          .attendance-wrapper select {
            padding: 5px 8px;
            border-radius: 5px;
            border: 1px solid #999;
          }

          .attendance-wrapper select:focus {
            outline: none;
            border-color: #007bff;
          }
        `}
      </style>
    </>
  );
};

export default AttendanceTable;
