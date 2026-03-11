import React from 'react';
import { connect } from 'react-redux';
import { useForm } from 'react-hook-form';
import { login } from '../../redux/actions';
import styles from './styles.module.css';

function LoginForm({ dispatch }) {
  const { register, handleSubmit, reset } = useForm({ mode: 'onChange' });

  const loginUser = (data) => {
    dispatch(login(data.name));
    reset();
  };

  return (
    <form onSubmit={handleSubmit(loginUser)}>
      <input
        {...register('name', { required: 'Required field' })}
        type="text"
        placeholder="Username..."
      />
      <input
        {...register('password', { required: 'Required field' })}
        type="password"
        placeholder="Password..."
      />
      <input type="submit" value={'Submit'} />
    </form>
  );
}

export default connect()(LoginForm);
