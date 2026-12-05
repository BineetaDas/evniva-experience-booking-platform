import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slice/auth.slice";
import usersReducer from "./slice/admin/users.slice";
import categoryReducer from "./slice/admin/category.slice";
import experienceReducer from "./slice/admin/experience.slice";
const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    category: categoryReducer,
    experience: experienceReducer,
  },
});

export default store;
