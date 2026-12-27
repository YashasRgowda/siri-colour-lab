import type { Metadata } from "next";
import { requireAdmin } from "@/server/auth";
import { listAdmins } from "@/server/store";
import { PageTitle } from "../../_ui/ui";
import { AddPerson, ChangePassword, People, SignOut } from "./forms";

export const metadata: Metadata = { title: "Account" };

export default async function AccountPage() {
  const me = await requireAdmin();
  const people = await listAdmins();
  return (
    <>
      <PageTitle title="Account" text={`Signed in as ${me.name} (${me.email}).`} />
      <div className="grid gap-5 lg:grid-cols-2">
        <ChangePassword />
        <div className="grid content-start gap-5">
          <People me={me.id} people={people.map((p) => ({ id: p.id, name: p.name, email: p.email }))} />
          <AddPerson />
        </div>
      </div>
      <SignOut />
    </>
  );
}
