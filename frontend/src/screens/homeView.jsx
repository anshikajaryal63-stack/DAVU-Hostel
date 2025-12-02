import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../components/loader.jsx";
import Message from "../components/message.jsx";
import { listStudents } from "../actions/studentActions";
import StudentsTableView from "./studentTableView";

const HomeView = ({ match, history }) => {
  const keyword = match.params.keyword;
  const pageNumber = match.params.pageNumber || 1;

  const userLogin = useSelector((state) => state.userLogin);
  const { loading: userLoading, userInfo } = userLogin;

  const dispatch = useDispatch();

  const studentsList = useSelector((state) => state.studentsList);
  const { loading, error } = studentsList;

  useEffect(() => {
    if (!userLoading && !userInfo) {
      history.push("/login");
    }
    dispatch(listStudents(keyword, pageNumber));
  }, [keyword, pageNumber, dispatch, userInfo, userLoading, history]);

  return (
    <>
      <h1>Students</h1>
      {loading ? (
        <Loading />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <StudentsTableView keyword={keyword} pageNumber={pageNumber} />
      )}
    </>
  );
};

export default HomeView;
