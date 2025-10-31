import ActionsDropdown from "@/components/action-dropdown"
import { Button } from "@/components/ui/button"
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

    const deleteMutation = useMutation(deleteUserMutationOptions());

const onConfirmDelete = () => {
  deleteMutation.mutate({ user_id: id }, {
    onSuccess: async () => {
      setShowCancelAlert(false);
      await queryClient.refetchQueries({ queryKey: ["users"] });
    }
  });
};



    const onCancel = () => setShowCancelAlert(false);

    // Customer dropdown
    if (type === "customer") {

      return (
        <>
          <ActionsDropdown
            items={[
              {id: `${id}-see`,
                component: (
                  <Button variant="ghost">
                    <Link to="/admin/users/customer/$customerId" params={{ customerId: id }}>
                      See customer
                    </Link>
                  </Button>
                ),
              },
              {id: `${id}-delete`,
                component: (
                  <Button variant="ghost" onClick={() => setShowCancelAlert(true)}>
                    Delete customer
                  </Button>
                ),
              },
            ]}
          />
          {showCancelAlert && (
            <DeactivateAlert
              message={`Are you sure you want to delete "${name}"?`}
              onCancel={onCancel}
              onConfirm={onConfirmDelete}
            />
          )}
        </>
      );
    }  else {
    return (
      <>
        <ActionsDropdown
          items={[
            {id: `${id}-see`,
              component: (
                <Button variant="ghost">
                  <Link to="/admin/users/$userId" params={{ userId: id }}>
                    See User
                  </Link>
                </Button>
              ),
            },
            {id: `${id}-update`,
              component: (
                <Button variant="ghost">
                  <Link to="/admin/users/update/$updateUserId" params={{ updateUserId: id }}>
                    Update User
                  </Link>
                </Button>
              ),
            },
            {id: `${id}-delete`,
              component: (
                <Button variant="ghost" onClick={() => setShowCancelAlert(true)}>
                  Delete User
                </Button>
              ),
            },
          ]}
        />
        {showCancelAlert && (
          <DeactivateAlert
            message={`Are you sure you want to delete "${name}"?`}
            onCancel={onCancel}
            onConfirm={onConfirmDelete}
          />
        )}
      </>
    );
  }
  },
}

];
