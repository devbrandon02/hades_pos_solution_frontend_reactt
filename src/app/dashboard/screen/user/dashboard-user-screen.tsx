import axiosClient from "@/api/axios/axios-client";
import { columnsUserTable } from "@/app/interfaces/data-tables-interface";
import { DataTableCustom } from "@/components/ui/data-table-custom";
import { useEffect, useState } from "react";
import { SortingState } from "@tanstack/react-table";

export const DashboardUserScreen = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [totalRows, setTotalRows] = useState(0);
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const fetchUsers = async () => {
    try {
      const { data } = await axiosClient.get("/user/list", {
        params: {
          page: pagination.pageIndex + 1,
          pageSize: pagination.pageSize,
        },
      });

      setUsers(data.users);
      setTotalRows(data.total);
    } catch (err) {
      console.error("Error list user data:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [pagination]);

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-4">Usuarios del sistema</h2>
      <DataTableCustom
        columns={columnsUserTable}
        data={users}
        totalRows={totalRows}
        pagination={pagination}
        setPagination={setPagination}
        manualPagination={true}
      />
    </div>
  );
};
