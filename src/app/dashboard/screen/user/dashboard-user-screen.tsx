import axiosClient from "@/api/axios/axios-client";
import { columnsUserTable } from "@/app/interfaces/data-tables-interface";
import { Button } from "@/components/ui/button";
import { DataTableCustom } from "@/components/ui/data-table-custom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { IconPlus } from "@tabler/icons-react";
import { useEffect, useState } from "react";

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
      <Dialog>
        <h2 className="text-3xl font-semibold mb-4">Usuarios del sistema</h2>
        <div className="flex items-center gap-2 justify-end">
          <Button variant="default" size="lg">
            <IconPlus />
            <span className="hidden lg:inline">
              {" "}
              <DialogTrigger>Crear Usuario</DialogTrigger>
            </span>
          </Button>
        </div>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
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
