import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How Furniture OS handles personal information on the web and in its staff app, connected Facebook and Instagram messages, and privacy and deletion requests.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold tracking-tight">Furniture OS privacy policy</h1>
        <div className="prose-fos mt-8 text-muted">
            <p>Effective December 10, 2026</p>
            <p>Furniture OS helps furniture businesses manage customer enquiries, sales, deliveries, service, and staff operations. This policy describes personal information handled through the Furniture OS web service, the Furniture OS staff app for iPhone and iPad, and its connected Meta app, FurnitureOS.</p>
            <p>The staff app is only for employees and managers of businesses that use Furniture OS. It is not for customers and has no sign-up. The business creates each account.</p>
            <p>The retailer you deal with decides how to use your information for its business. For a question about a purchase or conversation, contact that retailer or Facebook Page. Furniture OS privacy questions can also go to the <a href="#contact">contact below</a>.</p>
            <p><a href="#data-deletion">Request access, correction, or deletion of your information</a>.</p>
          <h2 id="collection">Information we collect</h2>
            <p>The information depends on the features the business uses and what you or its staff provide. It can include:</p>
            <ul>
              <li>Your name, phone number, email address, billing or delivery address, product interests, appointment preferences, and communication preferences.</li>
              <li>Quotes, orders, invoices, payment records, delivery details, service requests, notes, and documents or photos supplied for those activities.</li>
              <li>Staff account details, roles, access records, and operational records. Where a business uses employee features, these can include schedules, time records, payroll records, and employee documents.</li>
              <li>Technical information needed to run and protect the service, such as IP addresses, browser or device information, session cookies, diagnostic logs, and activity records.</li>
            </ul>
            <p>When you message a connected Facebook Page or Instagram business account, Meta sends Furniture OS the message text, account and conversation identifiers, message identifiers, and timing information. Furniture OS also records replies from staff and the automated assistant. For supported image attachments, Furniture OS records the Meta download link while awaiting processing and sends the image to Anthropic to read product details. Processing replaces the link with a textual description or a notice that the image could not be read. Links that are not processed may remain with other conversation records under the retention and deletion practices below. Furniture OS does not store the image as a file. Other attachments appear as type notes.</p>
            <p>If you give your name, phone number, product interests, or planned visit time in a conversation, Furniture OS can save those details as a prospect for the retailer.</p>
          <h2 id="staff-app">Furniture OS staff app</h2>
            <p>Access depends on the retailer&apos;s setup and the staff member&apos;s permissions. Where these features are available, Furniture OS handles information as follows.</p>
            <ul>
              <li><strong>Sign-in and security.</strong> Staff sign in with their email address and account. Their store access and role determine which records and tools they can use. We store the device name, app version, and IP address associated with sign-in to manage sessions and audit account activity. A device name can contain a person&apos;s name. If a staff member unlocks the app with Face ID, the device performs the check and the result stays on the device.</li>
              <li><strong>Camera and photos.</strong> The app asks for camera access to take delivery photos and scan store documents, and for photo library access to attach existing photos to deliveries and documents. The app does not ask for location access.</li>
              <li><strong>Documents and AI extraction.</strong> Staff can capture or import document pages. Drafts and previews stay on the device until staff upload the pages. Furniture OS stores uploaded pages and sends pages used for automated extraction to Anthropic. Those pages can contain customer names and contact details, sales bills, and product and price details. Authorized staff can review and correct the extracted information.</li>
              <li><strong>Sales and closeout.</strong> Authorized staff can work with customer quotes, look up orders, view purchase orders, and review scanned records. Where daily closeout is available, staff can enter notes and amounts by payment method and attach settlement records. Furniture OS records who took actions such as approving a review item or changing a closeout record for accountability and audit.</li>
              <li><strong>Completed-sale notifications.</strong> If the retailer has enabled sale notifications, Furniture OS can send its configured Slack channel the bill number, sale total, merchandise descriptions and quantities, and the name of the staff member who recorded the sale.</li>
              <li><strong>Timekeeping and payroll.</strong> If the retailer uses timekeeping, Furniture OS associates clock-in and clock-out times, breaks, and any notes, comments, or explanations with the staff account and store for time records and payroll. Where the retailer uses payroll features, Furniture OS also holds pay statements and employee documents the retailer adds. Staff timekeeping does not collect GPS location. A staff member sees only their own time in the app. Managers with the right permission see their team&apos;s time. Time and payroll records are not deleted automatically. They are kept as required by Canadian federal and Alberta law.</li>
              <li><strong>Deliveries.</strong> If the retailer uses delivery tools, staff can access delivery contact details and destinations and record outcomes, signatures, notes, and photos supplied for a stop. A signature is saved as an image together with the typed name of the person who signed and the time. Signature images and delivery photos are stored as private files that only signed-in staff with access to that store&apos;s deliveries can open. Each delivery note is marked as public or internal. Public notes can be seen by anyone who has the customer&apos;s delivery tracking link. Signatures, notes, and photos stay with the order and delivery record. They are not deleted automatically. They are kept as required by Canadian federal and Alberta law for transaction records, and backup copies of files follow the backup terms below.</li>
              <li><strong>Messages to customers.</strong> Furniture OS sends delivery-related and order-related messages, such as a post-delivery review request, by email through Resend, depending on the retailer&apos;s settings and the email address on file. Furniture OS does not send text messages today.</li>
            </ul>
          <h2 id="purposes">How we use information</h2>
            <p>Furniture OS and the business using it process information to:</p>
            <ul>
              <li>Answer enquiries, provide product information, arrange visits, and let staff follow up with customers and prospects.</li>
              <li>Prepare quotes, manage orders and payment records, arrange deliveries, and handle service or warranty requests.</li>
              <li>Send transactional messages and manage customer communications and recorded communication preferences.</li>
              <li>Support staff operations, reporting, accounting, and business administration.</li>
              <li>Maintain accounts, control access, diagnose problems, prevent misuse, and keep records needed for legal obligations or disputes.</li>
            </ul>
            <p>Messaging a Facebook Page does not by itself mean you have opted in to marketing text messages. If you explicitly agree in a conversation to receive text messages, Furniture OS can record that consent and its time. You can contact the retailer or <a href="#data-deletion">submit a privacy request</a> to withdraw consent or change your communication preferences.</p>
          <h2 id="sharing">Who receives information</h2>
            <p>Authorized staff of the relevant business can access information for their work. Furniture OS uses service providers to host the application, store records and files, deliver messages, and support connected features.</p>
            <p>These providers include Vercel for hosting and file storage, Neon for database services, Backblaze B2 for backups, and Resend for email. Furniture OS plans to add Twilio for text messages later. It is not connected today, and this policy will be updated before any text message is sent. Relevant delivery or address information may go to mapping and geocoding providers when a business uses those features.</p>
            <p>For connected social messaging, Meta processes messages and account identifiers so the business can receive and send replies. Furniture OS can send lead details and requests for human help to the business&apos;s staff Slack channels. These alerts can include a name, phone number, product interests, visit details, or conversation context.</p>
            <p>Where a business enables Meta purchase measurement, Furniture OS sends offline purchase events to Meta for purchase matching and advertising measurement. Events include purchase time, value, currency, and order or event identifiers. Matching information can include hashed phone numbers, email addresses, names, location fields, and customer identifiers. Hashing transforms these values before transmission. It does not make them anonymous, because Meta can use the values to match people.</p>
            <p>Information may also be disclosed when required by law or needed to address fraud, protect rights, or resolve a dispute. Providers and their systems may process information outside Canada. Their handling of information is also subject to their own terms and privacy policies.</p>
          <h2 id="ai">Automated assistance and AI</h2>
            <p>Furniture OS uses Anthropic&apos;s Claude AI services for enabled assistant features. Anthropic is the only AI provider. It receives text and images only to produce the result a feature asks for, such as a reply, an extraction, a classification, or a draft.</p>
            <p>Depending on what the business turns on, the following can go to Anthropic:</p>
            <ul>
              <li>Social replies: relevant recent conversation text, supported customer images, and business context, to generate a response or identify details for a prospect record.</li>
              <li>Staff documents: uploaded document pages, receipts, and card-terminal settlement images, to read bills, purchase orders, and settlement figures for staff review.</li>
              <li>Staff assistant: a staff member&apos;s question and the records the assistant looks up to answer it, within that person&apos;s permissions. A manager who asks about hours can cause time records to be included.</li>
              <li>Prospect notes: a salesperson&apos;s notes about a shopper, which can include a name, phone number, and email address, to fill in a prospect record.</li>
              <li>Email and notes: incoming business emails, pasted supplier order acknowledgements, and notes on tasks, service tickets, and web-entered delivery notes, to sort and summarize them for the business. Delivery notes written in the staff app are not sent.</li>
              <li>Drafts: customer follow-ups, service ticket updates, and supplier chasers that staff review before sending.</li>
            </ul>
            <p>Furniture OS stores extraction results and staff assistant conversations in its own database, tied to the staff account. For each AI call it also records the feature, model, token counts, and cost, and not the content. Anthropic handles the content under its own terms and privacy policy. Its retention period is set there, not by this policy.</p>
            <p>The social assistant can answer questions, search product information, save prospect details, and request staff help. AI responses can be wrong. Contact the retailer to confirm prices, availability, delivery arrangements, or other details before relying on a response. You can ask for a staff member in the conversation or contact the retailer directly.</p>
            <p>Avoid sending passwords, payment card details, government identification, or other sensitive information in a social message.</p>
          <h2 id="retention">Storage, security, and retention</h2>
            <p>Furniture OS uses account authentication, access controls, and other technical measures to protect business records. No method of transmission or storage can guarantee complete security.</p>
            <p>We keep transaction records, including quotes, orders, invoices, payments, closeout and settlement records, and purchase records, as required by Canadian federal and Alberta law. We keep other information for the business purposes described in this policy and as needed for accounting, legal obligations, security, and disputes. Conversation records and prospect records do not have a single automatic deletion period.</p>
            <p>A few records are removed automatically: records of failed sign-ins and of views of customer tracking, packet, and design links, which include the IP address, after 180 days, device sessions 30 days after they end, and database backups after 30 days. Most other records, including time, payroll, signature, delivery note, and extraction records, are not deleted automatically.</p>
            <h3 id="analytics">Analytics and tracking</h3>
            <p>The Furniture OS web app uses Vercel Web Analytics to count page views. We do not use it for advertising. The iOS app contains no analytics, advertising, or third-party tracking software and does not track you across other companies&apos; apps or websites. Where a business enables Meta purchase measurement, the server sends purchase events as described above. The iOS app does not send them.</p>
            <p>Deleting or unsending a message in Facebook or Instagram does not automatically delete the conversation, prospect, order, staff alert, or other records already held in Furniture OS or connected services. Use the request process below for those records.</p>
          <h2 id="data-deletion">Your choices and data deletion requests</h2>
            <p>You can request access to, correction of, or deletion of your personal information. You can also ask how the business uses it, change your communication preferences, or withdraw consent where processing relies on your consent. Legal or contractual restrictions and reasonable notice may apply to withdrawal. We will explain how withdrawal affects the services you receive.</p>
            <ol>
              <li>Contact the retailer or Page you dealt with, or email <a href="mailto:support@furniturepos.com">support@furniturepos.com</a> with the subject &quot;Furniture OS privacy request&quot;.</li>
              <li>Describe the request and identify the retailer, store, or Page. Include enough information to locate the records, such as your staff account email, the name used in the conversation, an approximate message date, or the relevant order number.</li>
              <li>We may ask for information needed to confirm your identity and authority before releasing, changing, or deleting records. Do not send your password or a full payment card number.</li>
            </ol>
            <p>Requests receive a manual review. This page does not trigger automatic deletion. Some records may need to remain for legal, accounting, security, or dispute purposes. Database backups follow a scheduled retention period. Backup copies of uploaded files and documents do not automatically expire and may require separate manual removal. Deleting a file in the app does not automatically remove its backup copy. If a request concerns a document, tell us which document so we can review whether its backup copy can be removed. We will explain any limits that apply to your request.</p>
            <p>Facebook and Instagram account settings let you manage permissions and information held by Meta. Removing an app connection or deleting information at Meta does not itself remove business records in Furniture OS.</p>
          <h2 id="contact">Contact and policy updates</h2>
            <p>Email <a href="mailto:support@furniturepos.com">support@furniturepos.com</a> for Furniture OS privacy questions or help routing a request to the relevant business.</p>
            <address>
              Furniture Superstore<br />
              3519 99 St NW<br />
              Edmonton, AB T6E 6S2, Canada<br />
              Retailer phone <a href="tel:+17804301999">780-430-1999</a>
            </address>
            <p>We may update this policy as the service or its data practices change. The effective date above identifies the current version.</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
