import type { ReactNode } from "react";
import type { AdminStatusColor } from "../../type/admin/common.type";

export interface AdminPageHeaderProps {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionIcon?: ReactNode;
  onAction?: () => void;
}

export interface AdminStatusChipProps {
  status: string;
  color: AdminStatusColor;
}

export interface AdminPaginationProps {
  page: number;
  count: number;
  onChange: (page: number) => void;
}


export interface AdminFormDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  mode: "add" | "edit" | "view";
}
