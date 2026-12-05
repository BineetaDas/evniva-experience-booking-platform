import { Query } from "appwrite";

import type {
  AppwriteUser,
  UserStatsCount,
} from "../../../types/interfaces/admin/user.interface";

import { tabledb } from "../../../lib/AppwriteClient";

import type {
  UserAccountType,
  UserSortOption,
  UserStatus,
} from "../../../types/type/admin/user.type";

interface GetUsersParams {
  page: number;
  limit: number;
  search: string;
  status: UserStatus | "all";
  accountType: UserAccountType;
  sort: UserSortOption;
}

const databaseId = import.meta.env.VITE_APPWRITE_TABLEDB_ID;
const tableId = import.meta.env.VITE_APPWRITE_USER_TABLE_ID;

const getUserCount = async (queries: string[]) => {
  const response = await tabledb.listRows({
    databaseId,
    tableId,
    queries: [...queries, Query.limit(1)],
  });

  return response.total;
};

// Get users list
export const getUsersfns = async (params: GetUsersParams) => {
  try {
    const { page, limit, search, status, accountType, sort } = params;

    const offset = (page - 1) * limit;

    const queries: string[] = [Query.notEqual("role", "admin")];

    if (accountType !== "all") {
      queries.push(Query.equal("role", accountType));
    }

    if (search.trim()) {
      queries.push(
        Query.or([
          Query.contains("name", search.trim()),
          Query.contains("email", search.trim()),
          Query.contains("phone", search.trim()),
        ]),
      );
    }

    if (status === "active") {
      queries.push(
        Query.or([Query.equal("isActive", true), Query.isNull("isActive")]),
      );
    }

    if (status === "inactive") {
      queries.push(Query.equal("isActive", false));
    }

    const sortQuery =
      sort === "oldest"
        ? Query.orderAsc("$createdAt")
        : Query.orderDesc("$createdAt");

    const response = await tabledb.listRows({
      databaseId,
      tableId,
      queries: [
        ...queries,
        sortQuery,
        Query.limit(limit),
        Query.offset(offset),
      ],
    });

    return {
      success: true,
      message: "Users fetched successfully",
      data: response.rows as unknown as AppwriteUser[],
      total: response.total,
    };
  } catch (error) {
    console.error("Get users error:", error);

    return {
      success: false,
      message: "Failed to get users",
      data: [] as AppwriteUser[],
      total: 0,
    };
  }
};

// Get user statistics
export const getUserStatsfns = async () => {
  try {
    const baseQueries = [Query.notEqual("role", "admin")];

    const inactiveQueries = [...baseQueries, Query.equal("isActive", false)];

    const now = new Date();

    const monthStart = new Date(
      now.getFullYear(),
      now.getMonth(),
      1,
    ).toISOString();

    const nextMonthStart = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1,
    ).toISOString();

    const newUsersQueries = [
      ...baseQueries,
      Query.greaterThanEqual("$createdAt", monthStart),
      Query.lessThan("$createdAt", nextMonthStart),
    ];

    const [totalUsers, inactiveUsers, newUsers] = await Promise.all([
      getUserCount(baseQueries),
      getUserCount(inactiveQueries),
      getUserCount(newUsersQueries),
    ]);

    const stats: UserStatsCount = {
      totalUsers,
      activeUsers: totalUsers - inactiveUsers,
      inactiveUsers,
      newUsers,
    };

    return {
      success: true,
      message: "User statistics fetched successfully",
      stats,
    };
  } catch (error) {
    console.error("Get user stats error:", error);

    return {
      success: false,
      message: "Failed to get user statistics",
      stats: {
        totalUsers: 0,
        activeUsers: 0,
        inactiveUsers: 0,
        newUsers: 0,
      } as UserStatsCount,
    };
  }
};

// Update user role
export const updateUserRolefns = async (
  userId: string,
  role: "user" | "organizer",
) => {
  try {
    const response = await tabledb.updateRow({
      databaseId,
      tableId,
      rowId: userId,
      data: { role },
    });

    return {
      success: true,
      message: "User role updated successfully",
      data: response as unknown as AppwriteUser,
    };
  } catch (error) {
    console.error("Update user role error:", error);

    return {
      success: false,
      message: "Failed to update user role",
      data: null,
    };
  }
};

// Update user status
export const updateUserStatusfns = async (
  userId: string,
  isActive: boolean,
) => {
  try {
    const response = await tabledb.updateRow({
      databaseId,
      tableId,
      rowId: userId,
      data: { isActive },
    });

    return {
      success: true,
      message: "User status updated successfully",
      data: response as unknown as AppwriteUser,
    };
  } catch (error) {
    console.error("Update user status error:", error);

    return {
      success: false,
      message: "Failed to update user status",
      data: null,
    };
  }
};

// Delete user
export const deleteUserfns = async (userId: string) => {
  try {
    await tabledb.deleteRow({
      databaseId,
      tableId,
      rowId: userId,
    });

    return {
      success: true,
      message: "User deleted successfully",
    };
  } catch (error) {
    console.error("Delete user error:", error);

    return {
      success: false,
      message: "Failed to delete user",
    };
  }
};
