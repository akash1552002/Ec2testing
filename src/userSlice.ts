import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


interface User {
  name: string;
  email: string;
  password: string;
}

interface UserState {
  users: User[];
  registrationSuccess: boolean;
}

const initialState: UserState = {
  users: [],
  registrationSuccess: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
      state.registrationSuccess = true;
    //   console.log("User added:", action.payload);
    //   console.log("All users now:", state.users);
    },
    resetRegistrationStatus: (state) => {
      state.registrationSuccess = false;
    },
  },
});

export const { addUser, resetRegistrationStatus } = userSlice.actions;
export default userSlice.reducer;
