
import { ID, Query } from "appwrite";

import type { SignUpData } from "../../../types/interfaces/auth/register.interface";
import type { LoginPayload } from "../../../types/interfaces/auth/login.interface";

import { account, tabledb } from "../../../lib/AppwriteClient";

// Register User / Organizer
export const registeruserfns = async (data: SignUpData) => {
  let sessionCreated = false;

  try {
    console.log("Data coming register fns:", data);

    const role = data.role === "organizer" ? "organizer" : "user";

    // 1. Create Authentication Account
    const response = await account.create({
      userId: ID.unique(),
      name: data.name,
      email: data.email,
      password: data.password,
    });

    // 2. Create Session
    await account.createEmailPasswordSession({
      email: data.email,
      password: data.password,
    });

    sessionCreated = true;

    const databaseId = import.meta.env.VITE_APPWRITE_TABLEDB_ID;
    const tableId = import.meta.env.VITE_APPWRITE_USER_TABLE_ID;

    // 3. Create User Profile
    const userResponse = await tabledb.createRow({
      databaseId,
      tableId,
      rowId: response.$id,
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        role,
        isActive: true,
      },
    });

    console.log("User Profile Created:", userResponse);

    // 4. Delete Registration Session
    await account.deleteSession("current");

    sessionCreated = false;

    return {
      success: true,
      message: "Account Registered Successfully",
      data: userResponse,
    };
  } catch (error: any) {
    console.log("Error Coming In Register:", error);

    if (sessionCreated) {
      try {
        await account.deleteSession("current");
      } catch (logoutError) {
        console.log("Session Cleanup Error:", logoutError);
      }
    }

    return {
      success: false,
      message: error?.message || "Registration Failed",
      data: null,
    };
  }
};

// Login User
export const loginuserfns = async (data: LoginPayload) => {
  let sessionCreated = false;

  try {
    console.log("Data coming login fns:", data);

    // 1. Create Login Session
    await account.createEmailPasswordSession({
      email: data.email,
      password: data.password,
    });

    sessionCreated = true;

    // 2. Find User Profile
    const response = await tabledb.listRows({
      databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
      tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
      queries: [Query.equal("email", data.email)],
    });

    console.log("Find User:", response);

    // 3. Check if Profile Exists
    if (response.rows.length === 0) {
      await account.deleteSession("current");
      sessionCreated = false;

      return {
        success: false,
        message: "User Not Found!",
        data: null,
      };
    }

    const profile = response.rows[0];

    // 4. Check User Active Status
    if (profile.isActive === false) {
      await account.deleteSession("current");
      sessionCreated = false;

      return {
        success: false,
        message: "Your account is suspended. Please contact the administrator.",
        data: null,
      };
    }

    // 5. Login Successful
    console.log("User Login Successfully");

    return {
      success: true,
      message: "User Login Successfully",
      data: profile,
    };
  } catch (error: any) {
    console.log("Error Coming In Login:", error);
    console.log("Error Message:", error?.message);

    if (sessionCreated) {
      try {
        await account.deleteSession("current");
      } catch (logoutError) {
        console.log("Session Cleanup Error:", logoutError);
      }
    }

    return {
      success: false,
      message: error?.message || "Login Failed",
      data: null,
    };
  }
};

// Logout User
export const logoutuserfns = async () => {
  try {
    await account.deleteSession("current");

    return {
      success: true,
      message: "User Logout Successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Logout failed",
    };
  }
};
