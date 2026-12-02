import React from "react";
import Link from "next/link";
import ButtonPrimary from "@/shared/ButtonPrimary";
import { SADHGURU_CONTACT } from "@/data/sadhguruFleet";

const AccountBilling = () => {
  return (
    <div className="space-y-6 sm:space-y-8">
      <h2 className="text-3xl font-semibold">Payments &amp; Corporate Billing</h2>
      <div className="w-14 border-b border-neutral-200 dark:border-neutral-700"></div>
      <div className="max-w-2xl space-y-5">
        <span className="text-xl font-semibold block">
          Sri Sadhguru Tours &amp; Travels Settlement Methods
        </span>
        <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
          We support direct trip settlements via <strong>UPI (GPay / PhonePe / Paytm)</strong>,{" "}
          <strong>Cash to Chauffeur</strong> after duty slip verification, and{" "}
          <strong>Monthly GST Corporate Invoicing</strong> for registered IT &amp; Pharma accounts.
        </p>
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-700 p-5 bg-neutral-50 dark:bg-neutral-800/50 space-y-2 text-sm">
          <div>
            <strong>24x7 Billing &amp; Dispatch Desk:</strong> {SADHGURU_CONTACT.primaryPhoneFormatted}
          </div>
          <div>
            <strong>Email:</strong> contact@srisadhgurutoursandtravels.com
          </div>
          <div>
            <strong>Digital Duty Slips:</strong> Generated automatically at trip completion via{" "}
            <Link href="/trip-sheet" className="text-primary-600 underline">
              Trip Sheet Portal
            </Link>
            .
          </div>
        </div>
        <div className="pt-4">
          <ButtonPrimary href="/contact">Request Corporate GST Billing</ButtonPrimary>
        </div>
      </div>
    </div>
  );
};

export default AccountBilling;
