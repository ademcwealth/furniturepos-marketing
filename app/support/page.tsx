import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Support",
  description: "Help for the FurniturePOS staff app and Furniture OS.",
};

const SUPPORT_EMAIL = "support@furniturepos.com";

export default function SupportPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">Support</h1>
        <div className="prose-fos mt-8 text-muted">
          <p>
            Help for the FurniturePOS staff app and Furniture OS. Email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and include your store, the
            screen you were on, and what happened. We reply on business days.
          </p>
          <h2>Signing in</h2>
          <ul>
            <li>
              Your business creates your account. The app cannot create one. Ask your manager if you
              do not have a sign-in.
            </li>
            <li>Use the email and password your business gave you. Check for typos and caps lock.</li>
            <li>Forgot your password? Ask your manager to reset it, or email us from your work address.</li>
            <li>If the app asks you to sign in again, your access changed. Sign in with the same account.</li>
          </ul>
          <h2>Something looks missing</h2>
          <ul>
            <li>
              Screens and figures depend on your role and brands. If a screen you need is missing,
              ask your manager to check your permissions.
            </li>
            <li>Update the app to the latest version from the App Store link your business gave you.</li>
            <li>
              If a save did not finish because the connection dropped, open the same screen. The app
              keeps your action and lets you check the result before it sends anything again.
            </li>
          </ul>
          <h2>Your data</h2>
          <p>
            To ask for your account or personal data to be deleted, email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}?subject=Account%20deletion%20request`}>{SUPPORT_EMAIL}</a>{" "}
            from your work address, or use Request account deletion on the More screen in the app.
            Some business records must be kept under Canadian federal and Alberta law. See the{" "}
            <a href="/privacy">privacy policy</a>.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
