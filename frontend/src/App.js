import React from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import { Container } from "react-bootstrap";
import Header from "./components/header";
import Footer from "./components/footer";

// Screens
import HomeView from "./screens/homeView";
import AddStudentView from "./screens/addStudentView";
import StudentDetailsView from "./screens/studentDetailsView";
import AnalysisView from "./screens/analysisView";
import LoginView from "./screens/Authentication Screens/LoginView";
import RegisterView from "./screens/Authentication Screens/RegisterView";
import AttendanceView from "./screens/attendanceView";
import ProfileView from "./screens/profileView";
import UserListView from "./screens/userListView";
import UserEditView from "./screens/userEditView";

// Components
import ViewRooms from "./components/viewroom";
import RoomCategory from "./components/RoomCategory";
import AllotRoom from "./components/allotrooms";
import MessMenu from "./components/messmenu";
import MessBilling from "./components/messbilling";
import MessComplaint from "./components/messComplaint";
import FeeStructure from "./components/feeStructure";
import PaymentGateway from "./components/paymentGateway";
import PaymentHistory from "./components/paymentHistory";
import PendingDues from "./components/pendingdue";
import DamageReports from "./components/damagereports";
import Feedback from "./components/feedback";
import ComplaintHistory from "./components/historyComplaint";
import MessRecords from "./components/messRecord";
import FeedbackList from "./components/feedbackList";

const App = () => {
  return (
    <Router>
      <Header />
      <main
        className="py-3"
        style={{
          backgroundImage: "url('/shiku.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "100vh",
        }}
      >
        <Container>
          <Switch>
            {/* User Routes */}
            <Route path="/user/:userId/edit" component={UserEditView} />
            <Route path="/userList" component={UserListView} />
            <Route path="/profile" component={ProfileView} />

            {/* Attendance & Analysis */}
            <Route path="/attendance" component={AttendanceView} />
            <Route path="/analysis" component={AnalysisView} />

            {/* Student Routes */}
            <Route path="/addStudent" component={AddStudentView} />
            <Route path="/student/edit/:id" component={AddStudentView} />
            <Route path="/student/:id" component={StudentDetailsView} />

            {/* Authentication */}
            <Route path="/login" component={LoginView} />
            <Route path="/register" component={RegisterView} />

            {/* HomeView with optional keyword & pagination */}
            <Route
              path="/search/:keyword/page/:pageNumber"
              component={HomeView}
              exact
            />
            <Route path="/search/:keyword" component={HomeView} exact />
            <Route path="/page/:pageNumber" component={HomeView} exact />
            <Route path="/" component={HomeView} exact />

            {/* Hostel & Room Management */}
            <Route path="/view-rooms" component={ViewRooms} />
            <Route path="/rooms category" component={RoomCategory} />
            <Route path="/allot rooms" component={AllotRoom} />

            {/* Mess Management */}
            <Route path="/menu" component={MessMenu} />
            <Route path="/pay per meal" component={MessBilling} />
            <Route path="/complaints" component={MessComplaint} />
            <Route path="/fee structure" component={FeeStructure} />
            <Route path="/payment gateway" component={PaymentGateway} />
            <Route path="/payment history" component={PaymentHistory} />

            {/* Other */}
            <Route path="/pending dues" component={PendingDues} />
            <Route path="/damage reports" component={DamageReports} />
            <Route path="/feedback" component={Feedback} />
            <Route path="/history" component={ComplaintHistory} />
            {/* <Route path="/record" component={MessRecords} />
            <Route path="/list" component={FeedbackList} /> */}
          </Switch>
        </Container>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
