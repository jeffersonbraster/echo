"use client";

import { useQuery, useMutation } from "convex/react";
import { OrganizationSwitcher, SignInButton, UserButton } from "@clerk/nextjs";
import { api } from "@workspace/backend/_generated/api";
import { Button } from "@workspace/ui/components/button";

export default function Page() {
  const users = useQuery(api.users.getMany);
  const addUser = useMutation(api.users.add);

  return (
    <div className="flex flex-col items-center justify-center min-h-svh">
      <p>web</p>
      <OrganizationSwitcher hidePersonal />
      <UserButton />
      <pre className="">{JSON.stringify(users, null, 2)}</pre>
      <Button onClick={() => addUser()}>add</Button>
    </div>
  );
}
