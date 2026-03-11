import { connect } from 'react-redux';
import React from 'react';
import { logout } from '../../redux/actions';
import styles from './styles.module.css';

function UserProfile({ user, dispatch }) {
  const handleClick = () => {
    dispatch(logout());
  };

  return (
    <div className={styles.profile}>
      <h2>User Profile</h2>
      <p>Welcome {user}!</p>
      <button onClick={() => handleClick()}>Logout</button>
    </div>
  );
}

const mapStateToPrors = (state) => {
  return {
    user: state.user,
  };
};

export default connect(mapStateToPrors)(UserProfile);
