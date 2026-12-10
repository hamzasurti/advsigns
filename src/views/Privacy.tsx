import type { ReactNode } from "react";
import type { PageMeta } from "../lib/meta";
import PageHead from "../components/PageHead";
import { Link } from "../lib/router";
import { business } from "../content/site";

export const meta: PageMeta = {
    title: "Privacy Policy",
    description: "How Advanced Sign & Banner collects, uses and protects your information, including our SMS text messaging terms, opt-out and help options.",
};

const EFFECTIVE = "December 10, 2026";

function Part({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="grid sm:grid-cols-[3rem_1fr] gap-x-4 border-b border-ink/20 py-8">
      <span className="label text-green pt-2">{String(n).padStart(2, "0")}</span>
      <div>
        <h2 className="display display-4">{title}</h2>
        <div className="mt-4 space-y-4 text-ink-soft">{children}</div>
      </div>
    </section>
  );
}

export default function Privacy() {
  return (
    <div>
      <PageHead
        eyebrow="Privacy"
        lead={<>How {business.name} handles the information you give us, including text messages. Effective {EFFECTIVE}.</>}
      >
        <h1 className="display display-1">Privacy Policy</h1>
      </PageHead>

      <section className="on-paper bg-paper-2">
        <div className="wrap py-[var(--s13)]">
          <div className="measure border-t border-ink/20">
            <Part n={1} title="Who we are">
              <p>
                {business.name} is a sign shop at {business.street}, {business.cityLine}. This policy covers
                this website, our quote forms, and the text messages (SMS) we send. Questions go
                to <a href={business.emailHref} className="link">{business.email}</a> or{" "}
                <a href={business.phoneHref} className="link">{business.phone}</a>.
              </p>
            </Part>

            <Part n={2} title="What we collect">
              <p>
                When you fill out a quote form, we collect what you type in: your name, email address,
                phone number, company, and the details of your project. We use this only to answer your
                request, prepare quotes, and work with you on your job.
              </p>
            </Part>

            <Part n={3} title="Text messages (SMS)">
              <ul className="list-disc pl-5 space-y-3">
                <li>
                  <strong className="text-ink">Consent.</strong> When you give us your phone number and submit a
                  form on this site, you consent to receive text messages from {business.name} about your
                  quote, project, and our services. Consent is not a condition of any purchase.
                </li>
                <li>
                  <strong className="text-ink">Message frequency.</strong> Message frequency varies with your
                  project. You may receive recurring messages while we work together.
                </li>
                <li>
                  <strong className="text-ink">Message and data rates may apply.</strong> Your mobile
                  carrier&rsquo;s normal rates apply to messages you send and receive.
                </li>
                <li>
                  <strong className="text-ink">Opting out.</strong> Reply STOP to any message to stop
                  receiving texts from us. You can also reply END, CANCEL, UNSUBSCRIBE, QUIT, or STOPALL.
                  We will send one message confirming you are opted out, then no more.
                </li>
                <li>
                  <strong className="text-ink">Help.</strong> Reply HELP to any message for more
                  information, or call us at <a href={business.phoneHref} className="link">{business.phone}</a>.
                </li>
                <li>
                  Carriers are not liable for delayed or undelivered messages.
                </li>
              </ul>
            </Part>

            <Part n={4} title="Sharing your information">
              <p>
                We do not sell, rent, or share your personal information with third parties for their
                marketing purposes. No mobile information will be shared with third parties or affiliates
                for marketing or promotional purposes. Text messaging opt-in data and consent will not be
                shared with any third parties.
              </p>
              <p>
                We share information only with the service providers that help us run this site and
                deliver messages (for example, the service that sends our form submissions to our inbox),
                and only so they can do that work, or when the law requires it.
              </p>
            </Part>

            <Part n={5} title="Your choices">
              <p>
                You can ask us to update or delete the information you&rsquo;ve given us at any time.
                Email <a href={business.emailHref} className="link">{business.email}</a> or
                call <a href={business.phoneHref} className="link">{business.phone}</a>.
              </p>
            </Part>

            <Part n={6} title="Changes to this policy">
              <p>
                If we change this policy, we will post the new version on this page with a new effective
                date. Have a question? <Link to="/contact" className="link">Contact us</Link>.
              </p>
            </Part>
          </div>
        </div>
      </section>
    </div>
  );
}
