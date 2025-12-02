import React, { useEffect } from "react";
import { LinkContainer } from "react-router-bootstrap";
import { Table, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import Message from "../components/message";
import Loader from "../components/loader";
import { listUsers, deleteUser } from "../actions/userActions";

const UserListView = ({ history }) => {
  const dispatch = useDispatch();

  const userList = useSelector((state) => state.userList);
  const { loading, error, users } = userList;

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const userDelete = useSelector((state) => state.userDelete);
  const { success: successDelete } = userDelete;

  useEffect(() => {
    if (userInfo && userInfo.isAdmin) {
      dispatch(listUsers());
    } else {
      history.push("/login");
    }
  }, [dispatch, history, successDelete, userInfo]);

  const deleteHandler = (id) => {
    if (window.confirm("Are you sure")) {
      dispatch(deleteUser(id));
    }
  };

  return (
    <>
      <h1>Users</h1>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <Table className="user-table" responsive>
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>ADMIN</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user._id}</td>
                <td>{user.name}</td>
                <td>
                  <a href={`mailto:${user.email}`}>{user.email}</a>
                </td>
                <td className="admin-icon">
                  {user.isAdmin ? (
                    <i className="fas fa-check check"></i>
                  ) : (
                    <i className="fas fa-times cross"></i>
                  )}
                </td>
                <td>
                  <LinkContainer to={`/user/${user._id}/edit`}>
                    <Button className="edit-btn btn-sm">
                      <i className="fas fa-edit"></i>
                    </Button>
                  </LinkContainer>

                  <Button
                    className="delete-btn btn-sm"
                    onClick={() => deleteHandler(user._id)}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* INTERNAL CSS */}
      <style>
        {`
          .user-table {
            width: 100%;
            border-collapse: collapse;
            font-family: Arial, sans-serif;
            font-size: 14px;
            text-align: center;
            margin-top: 15px;
          }

          .user-table th {
            background-color: #343a40;
            color: white;
            padding: 12px;
            font-weight: bold;
          }

          .user-table td {
            padding: 12px;
            border: 1px solid #ddd;
          }

          /* Alternate rows */
          .user-table tr:nth-child(even) {
            background-color: #f8f9fa;
          }

          /* Hover effect */
          .user-table tr:hover {
            background-color: #e8f4ff;
          }

          /* Email links */
          .user-table td a {
            text-decoration: none;
            color: #007bff;
          }

          .user-table td a:hover {
            text-decoration: underline;
          }

          /* Admin Icons */
          .admin-icon .check {
            color: green;
            font-size: 18px;
          }

          .admin-icon .cross {
            color: red;
            font-size: 18px;
          }

          /* Buttons */
          .edit-btn {
            background-color: #f8f9fa;
            border: 1px solid #6c757d;
            margin-right: 5px;
          }

          .edit-btn:hover {
            background-color: #e2e6ea;
          }

          .delete-btn {
            background-color: #dc3545;
            border: none;
            color: white;
          }

          .delete-btn:hover {
            background-color: #c82333;
          }
        `}
      </style>
    </>
  );
};

export default UserListView;
