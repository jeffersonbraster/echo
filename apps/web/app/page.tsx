'use client'

import { useQuery, useMutation, Authenticated, Unauthenticated } from 'convex/react'
import { SignInButton, UserButton } from '@clerk/nextjs'
import { api } from '@workspace/backend/_generated/api'
import { Button } from '@workspace/ui/components/button'

export default function Page() {
  const users = useQuery(api.users.getMany);
  const addUser = useMutation(api.users.add);

  return (
    <>
      <Authenticated>
        <div className="flex flex-col items-center justify-center min-h-svh">
          <p>web</p>
          <UserButton />
          <pre className=''>{JSON.stringify(users, null, 2)}</pre>
          <Button onClick={() => addUser()}>add</Button>
        </div>
      </Authenticated>
      <Unauthenticated>
        <p>precisa logar</p>
        <SignInButton />
      </Unauthenticated>
    </>
  )
}
