const initialState = {
  user: null,
  isAuthenticated: false,
};
const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        user: action.payload,
        isAuthenticated: true,
      };
    case 'LOGOUT':
      return {
        user: null,
        isAuthenticated: false,
      };
    default:
      return state;
  }
};
export default userReducer;
