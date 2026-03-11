import './App.css';
import React from 'react';
import { connect } from 'react-redux';
import LoginForm from './components/loginForm';
import UserProfile from './components/userProfile';

function App({ isAuthenticated }) {
  console.log(isAuthenticated);
  return (
    <div className="mainContainer">
      <div className="userContainer">
        <h1>Authentication App</h1>
        {isAuthenticated ? <UserProfile /> : <LoginForm />}
      </div>
    </div>
  );
}

const mapStateToPrors = (state) => {
  return {
    isAuthenticated: state.isAuthenticated,
  };
};

export default connect(mapStateToPrors)(App);
