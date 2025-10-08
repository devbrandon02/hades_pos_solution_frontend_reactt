"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/components/user-avatar";
import { IconDotsVertical, IconArrowsUpDown } from "@tabler/icons-react";
import { ColumnDef } from "@tanstack/react-table";

export interface UserTable {
  id: number;
  name: string;
  email: string;
  phone: string;
  identificationCard: string;
  IsVerified: boolean;
  Roles: string[];
}

export const columnsUserTable: ColumnDef<UserTable>[] = [
  {
    accessorKey: "IdentificationCard",
    header: ({ column }) => {
      return (
        <div className="flex items-center font-semibold text-[secondary]">
          <Button
            variant="ghost"
            className="flex items-center justify-center font-bold cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            CEDULA
            <IconArrowsUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
  },
  {
    accessorKey: "Name",
    header: ({ column }) => {
      return (
        <div className="flex items-center font-bold text-[secondary]">
          <Button
            variant="ghost"
            className="flex items-center justify-center font-bold cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            NOMBRE
            <IconArrowsUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const name: string = row.getValue("Name");
      return (
        <div className="flex items-center">
          <UserAvatar name={name} />
          <span className="ml-2 text-gray-800 font-medium">{name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "Email",
    header: ({ column }) => {
      return (
        <div className="flex items-center font-semibold text-[secondary] ">
          <Button
            variant="ghost"
            className="flex items-center justify-center font-bold cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            EMAIL
            <IconArrowsUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
  },
  {
    accessorKey: "Phone",
    header: ({ column }) => {
      return (
        <div className="flex items-center font-semibold text-[secondary]">
          <Button
            variant="ghost"
            className="flex items-center justify-center font-bold cursor-pointer"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            TELEFONO
            <IconArrowsUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
  },
  {
    accessorKey: "Roles",
    header: () => (
      <div className="flex items-center font-bold text-[secondary]">ROLES</div>
    ),
    cell: ({ row }) => {
      const roles = row.original.Roles;

      return roles && roles.length > 0 ? (
        <p className="font-semibold">
          {roles.map((r: any) => r.Name).join(", ")}
        </p>
      ) : (
        <p className="font-bold uppercase text-gray-400">Sin rol</p>
      );
    },
  },
  {
    accessorKey: "IsVerified",
    header: () => (
      <div className="flex items-center font-bold text-[secondary]">ESTADO</div>
    ),
    cell: ({ row }) =>
      row.original.IsVerified ? (
        <div className="text-green-600 font-bold h-10 flex rounded-full px-3 py-1 items-center">
          Activo
        </div>
      ) : (
        <div className="text-red-600 font-bold h-10 flex items-center rounded-full px-3 py-1">
          Inactivo
        </div>
      ),
  },
  {
    id: "actions",
    header: () => {
      return (
        <div className="flex items-center font-bold text-[secondary]|">
          ACCIONES
        </div>
      );
    },
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="data-[state=open]:bg-muted text-muted-foreground flex size-8"
            size="icon"
          >
            <IconDotsVertical />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-32">
          <DropdownMenuItem>Editar</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Eliminar</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];
