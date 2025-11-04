import ActionsDropdown from "@/components/action-dropdown"
import { deleteUserMutationOptions } from "@/service/user-admin"
import { useMutation } from "@tanstack/react-query"
import { Link } from "@tanstack/react-router"
import { type ColumnDef, type RowData } from "@tanstack/react-table"
import { useState } from "react"
import { queryClient } from '@/integrations/tanstack-query/root-provider'
import { DeactivateAlert } from "./DeactivateAlert"


declare module '@tanstack/react-table' {
  //allows us to define custom properties for our columns
  interface ColumnMeta<TData extends RowData, TValue> {
    filterVariant?: 'text' | 'range' | 'select'
    // activeFilters?: {
    //   column_search?: string;
    //   text?: string;
    //   type_user?: string;
    // };
  }
}export type GeneralUser = {
  id: string;
  email: string;
  password: string;
  type_user: "admin" |'marketing' | "customer";
  is_enabled: boolean 
};

export const columnsUser: ColumnDef<GeneralUser>[] = [

  {
    accessorKey: "email",
    header: "Email",
    filterFn: 'includesString',
  },
    {
    accessorKey: "type_user",
    header: "Type",
  },
  {
    accessorKey: "is_enabled",
    header: "Status",
    cell: ({ row }) => {
      const enabledRaw = row.getValue("is_enabled");
      const enabled = Boolean(enabledRaw === true || enabledRaw === "true" || enabledRaw === 1);
      return <div>{enabled ? "Active" : "Inactive"}</div>;
    },
  },

  {
    accessorKey: "actions",
    header: "Info",
    cell: ({ row }) => {
      const id = row.original.id 
      const name = row.getValue<string>("email");
      const type = row.getValue<string>("type_user");
      const [showCancelAlert, setShowCancelAlert] = useState(false);
      const status = !row.getValue<boolean>("is_enabled") ? "Inactive" : "Active"
      const deleteMutation = useMutation(deleteUserMutationOptions());

      const onConfirmDelete = () => {
        deleteMutation.mutate({ user_id: id }, {
          onSuccess: () => {
            setShowCancelAlert(false);
            queryClient.refetchQueries({ queryKey: ["users"] });
          }
        });
      };

      const actions = []
      if (type === "customer") {
        actions.push(
          { id: `${id}-see`,
            component: (
                <Link to="/admin/users/customer/$customerId" params={{ customerId: id }}
                  className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                  See customer
                </Link>
            ),
          },
        )
        if (type === "customer" && status === "Active") {
          actions.push({id: `${id}-delete`,
            component: (
              <button type="button" onClick={() => setShowCancelAlert(true)}
                className="text-red-600 hover:bg-accent w-full hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                Delete customer
              </button>
            ),
          })
        } 
      } else {
        actions.push({ id: `${id}-see`,
          component: (
              <Link to="/admin/users/$userId" params={{ userId: id }}
                className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                See User
              </Link>
          ),
        },
        { id: `${id}-update`,
          component: (
              <Link to="/admin/users/update/$updateUserId" params={{ updateUserId: id }}
                className="hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                Update User
              </Link>
          ),
        })
        if (status === "Active") {
          actions.push({id: `${id}-delete`,
            component: (
              <button type="button" onClick={() => setShowCancelAlert(true)}
                className="text-red-600 hover:bg-accent w-full hover:text-accent-foreground dark:hover:bg-accent/50 text-sm font-medium">
                Delete User
              </button>
            ),
          })
        }
      }

      // Customer dropdown
      if (type === "customer") {
        return (
          <>
            <ActionsDropdown items={actions} />
            {showCancelAlert && (
              <DeactivateAlert
                message={`Are you sure you want to delete "${name}"?`}
                onCancel={() => setShowCancelAlert(false)}
                onConfirm={onConfirmDelete}
              />
            )}
          </>
        );
      } else {
        return (
          <>
            <ActionsDropdown items={actions} />
            {showCancelAlert && (
              <DeactivateAlert
                message={`Are you sure you want to delete "${name}"?`}
                onCancel={() => setShowCancelAlert(false)}
                onConfirm={onConfirmDelete}
              />
            )}
          </>
        );
      }
    },
  }
];