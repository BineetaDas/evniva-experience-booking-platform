import type {
  UserAccountType,
  UserSortOption,
  UserStatus,
} from "../../type/admin/user.type";

export interface AppwriteUser {
  $id: string;
  name: string;
  email: string;
  phone?: string | null;
  profileImage?: string | null;
  role: "user" | "organizer" | "admin";
  isActive: boolean | null;
  $createdAt: string;
  $updatedAt?: string;
}

export interface UserStatsCount {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  newUsers: number;
}

export interface UsersState {
  users: AppwriteUser[];
  isLoading: boolean;
  isError: string | null;
  total: number;
  stats: UserStatsCount;
  statsLoading: boolean;
  statsLoaded: boolean;
  page: number;
  limit: number;
  search: string;
  status: UserStatus | "all";
  accountType: UserAccountType;
  sort: UserSortOption;
  getUsersRequestId: string | null;
}

export interface UserStatsProps {
  total: number;
  stats: UserStatsCount;
}

export interface UserFiltersProps {
  search: string;
  status: UserStatus | "all";
  accountType: UserAccountType;
  sort: UserSortOption;
}

export interface UserTableProps {
  users: AppwriteUser[];
}
