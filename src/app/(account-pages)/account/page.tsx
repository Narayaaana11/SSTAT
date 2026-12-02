"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import Label from "@/components/Label";
import Avatar from "@/shared/Avatar";
import ButtonPrimary from "@/shared/ButtonPrimary";
import Input from "@/shared/Input";

const AccountPage = () => {
  const { data: session } = useSession();
  const user = session?.user as any;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [assignedVehicle, setAssignedVehicle] = useState("");
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
      setPhone(user.phone || "");
      setAssignedVehicle(user.assigned_vehicle || "");
    }
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: user?.id,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          assigned_vehicle: assignedVehicle.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to update account info.");
      }
      setStatusMsg({ type: "ok", text: "Account information updated successfully." });
    } catch (err: any) {
      setStatusMsg({ type: "err", text: err?.message || "Could not update account info." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <h2 className="text-3xl font-semibold">Account information</h2>
      <div className="w-14 border-b border-neutral-200 dark:border-neutral-700"></div>
      {!user && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span className="text-amber-900 dark:text-amber-200">
            Please sign in to view and update your account details.
          </span>
          <Link
            href="/login"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-primary-6000 text-white font-semibold text-xs hover:bg-primary-700 transition-colors"
          >
            Sign In
          </Link>
        </div>
      )}
      <div className="flex flex-col md:flex-row">
        <div className="flex-shrink-0 flex items-start">
          <div className="relative rounded-full overflow-hidden flex">
            <Avatar sizeClass="w-32 h-32" userName={name || "SSTAT"} />
          </div>
        </div>
        <form onSubmit={handleSave} className="flex-grow mt-10 md:mt-0 md:pl-16 max-w-3xl space-y-6">
          {statusMsg && (
            <div
              className={`p-3 rounded-xl text-sm font-medium ${
                statusMsg.type === "ok"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300"
                  : "bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300"
              }`}
            >
              {statusMsg.text}
            </div>
          )}
          <div>
            <Label>Name</Label>
            <Input
              className="mt-1.5"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full Name"
              required
            />
          </div>
          <div>
            <Label>Email</Label>
            <Input
              className="mt-1.5"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contact@srisadhgurutoursandtravels.com"
            />
          </div>
          <div>
            <Label>Phone number</Label>
            <Input
              className="mt-1.5"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 81061 17704"
              required
            />
          </div>
          {user?.role === "driver" && (
            <div>
              <Label>Assigned Vehicle</Label>
              <Input
                className="mt-1.5"
                value={assignedVehicle}
                onChange={(e) => setAssignedVehicle(e.target.value)}
                placeholder="TS 08 UB 4512 (Innova Crysta)"
              />
            </div>
          )}
          <div className="pt-2">
            <ButtonPrimary type="submit" disabled={saving || !user}>
              {saving ? "Updating..." : "Update info"}
            </ButtonPrimary>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountPage;
