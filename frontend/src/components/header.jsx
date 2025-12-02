import React from "react";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import { Route } from "react-router-dom";
import { LinkContainer } from "react-router-bootstrap";
import SearchBox from "./searchBox";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../actions/userActions";
import { Link } from "react-router-dom";

const Header = ({ history }) => {
  const dispatch = useDispatch();
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const logoutHandler = () => {
    dispatch(logout());
    history.push("/login");
  };
  return (
    <header>
  <div
    style={{
         width: "100%",
      backgroundColor: "#343a40",
      color: "white",
      padding: "8px 0",
      textAlign: "center",
      fontWeight: "bold",
      letterSpacing: "1px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "14px",
      fontSize: "30px", 
    }}
  >
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ310ursm_oQmcNtsZEWGKBT2p-NIX_yldx0Q&s"
      alt="DAV University Logo"
      style={{ height: "50px", objectFit: "contain" }}
    />
    <span><Link to="/">DAVU HOSTEL MANAGEMENT SYSTEM</Link></span>
  </div>
   <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
        <Container fluid>
          <LinkContainer to="/">
            <Navbar.Brand> </Navbar.Brand>
          </LinkContainer>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Route render={({ history }) => <SearchBox history={history} />} />
            <Nav className="ml-auto">
              <NavDropdown title="Accommodation">
                <LinkContainer to="/view-rooms">
                   <NavDropdown.Item>View Rooms</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/rooms category">
                  <NavDropdown.Item>Rooms Category</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/allot rooms">
                  <NavDropdown.Item>Allot Rooms</NavDropdown.Item>
                </LinkContainer>
              </NavDropdown>
              <NavDropdown title="Student">
                <LinkContainer to="/attendance">
                  <NavDropdown.Item>Attendance</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/addStudent">
                  <NavDropdown.Item>Add Student</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/analysis">
                  <NavDropdown.Item>View Analysis</NavDropdown.Item>
                </LinkContainer>
              </NavDropdown>
              <NavDropdown title="Mess">
                <LinkContainer to="/menu">
                  <NavDropdown.Item>Menu</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/complaints">
                  <NavDropdown.Item>Mess Complaints</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/pay per meal">
                  <NavDropdown.Item>Billing</NavDropdown.Item>
                </LinkContainer>
              </NavDropdown>
              <NavDropdown title="Payment">
                <LinkContainer to="/fee structure">
                  <NavDropdown.Item>Fee Structure</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/payment gateway">
                  <NavDropdown.Item>Payment Gateway</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/payment history">
                  <NavDropdown.Item>Payment History</NavDropdown.Item>
                </LinkContainer>
               </NavDropdown>
              <NavDropdown title="More">
                <LinkContainer to="/feedback">
                  <NavDropdown.Item>Feedback</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/history">
                  <NavDropdown.Item>HistoryComplaint</NavDropdown.Item>
                </LinkContainer>
                {/* <LinkContainer to="/record">
                  <NavDropdown.Item>MessRecord</NavDropdown.Item>
                </LinkContainer>
                <LinkContainer to="/list">
                  <NavDropdown.Item>FeedbackList</NavDropdown.Item>
                </LinkContainer>
                 */}
                 </NavDropdown>

              {userInfo ? (
                <NavDropdown title={userInfo.name} id="username">
                  <LinkContainer to="/profile">
                    <NavDropdown.Item>Profile</NavDropdown.Item>
                  </LinkContainer>
                  {userInfo.isAdmin && (
                    <LinkContainer to="/userList">
                      <NavDropdown.Item>Users List</NavDropdown.Item>
                    </LinkContainer>
                  )}
                  <NavDropdown.Item onClick={logoutHandler}>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>
                
              ) : (
                <LinkContainer to="/login">
                  <Nav.Link>
                    <i className="fas fa-user"></i> Sign In
                  </Nav.Link>
                </LinkContainer>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
