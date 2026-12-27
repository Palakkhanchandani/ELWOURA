import { createFileRoute } from "@tanstack/react-router";

const META_DESCRIPTION =
  "Read Elwoura's Privacy Policy to understand how we collect, use and protect personal information shared through our website and communication channels.";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Elwoura" },
      { name: "description", content: META_DESCRIPTION },
      { property: "og:title", content: "Privacy Policy | Elwoura" },
      { property: "og:description", content: META_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicy,
});

interface PolicySectionProps {
  number: string;
  title: string;
  children: React.ReactNode;
}

function PolicySection({ number, title, children }: PolicySectionProps) {
  return (
    <section className="border-t border-alabaster pt-8 first:border-t-0 first:pt-0">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-sm font-semibold tracking-wider text-teal">
          {number}
        </span>
        <h2 className="font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
          {title}
        </h2>
      </div>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/80">{children}</div>
    </section>
  );
}

function PrivacyPolicy() {
  return (
    <>
      <header className="section-dark bg-cinematic border-b border-paper/10 pb-16 pt-36 md:pb-20 md:pt-44">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow text-alabaster">Legal</p>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-paper md:text-6xl">
              Privacy Policy
            </h1>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-alabaster/80">
              <p>Effective Date: 27 December 2026</p>
              <p>Last Updated: 27 December 2026</p>
            </div>
          </div>
        </div>
      </header>

      <article className="section-light py-16 md:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl space-y-10">
            <PolicySection number="01" title="Introduction">
              <p>
                At Elwoura, we value your privacy and understand the importance of protecting your
                personal information. This Privacy Policy explains how we collect, use, store and
                protect your information when you visit our website, submit an enquiry or
                communicate with us.
              </p>
              <p>
                By using our website or voluntarily submitting your information, you acknowledge the
                practices described in this Privacy Policy.
              </p>
            </PolicySection>

            <PolicySection number="02" title="Information We Collect">
              <p>
                When you visit our website or interact with Elwoura, we may collect certain personal
                information, including:
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-teal">
                <li>Full name.</li>
                <li>Email address.</li>
                <li>Phone number.</li>
                <li>Business or company name, if provided.</li>
                <li>Message or enquiry details.</li>
                <li>Any additional information you voluntarily share with us.</li>
              </ul>
              <p>
                When you visit our website, certain technical information may also be processed by
                our hosting and infrastructure providers. This may include IP addresses, browser
                details, device information and server request data, depending on the services and
                configurations being used.
              </p>
            </PolicySection>

            <PolicySection number="03" title="How We Use Your Information">
              <p>The information collected may be used for the following purposes:</p>
              <ul className="list-disc space-y-2 pl-5 marker:text-teal">
                <li>To respond to your enquiries and requests.</li>
                <li>To understand your business requirements.</li>
                <li>To provide information about our digital marketing services.</li>
                <li>To discuss potential projects and business opportunities.</li>
                <li>To communicate with existing and potential clients.</li>
                <li>To improve our website and user experience.</li>
                <li>To maintain business records and fulfil applicable legal obligations.</li>
              </ul>
              <p>
                We use personal information only for relevant business purposes and in accordance
                with applicable privacy requirements.
              </p>
            </PolicySection>

            <PolicySection number="04" title="Contact Form Information">
              <p>
                Our website provides a contact form through which visitors can connect with Elwoura.
              </p>
              <p>
                When you submit the form, we may collect your name, email address, phone number and
                message.
              </p>
              <p>
                This information is used to understand your requirements, respond to your questions
                and communicate with you regarding our services.
              </p>
              <p>
                Please avoid submitting sensitive or confidential personal information through the
                contact form unless it is necessary for your enquiry.
              </p>
            </PolicySection>

            <PolicySection number="05" title="WhatsApp Communication">
              <p>
                For convenient communication, our website provides an option to contact Elwoura
                through WhatsApp.
              </p>
              <p>Visitors can choose to communicate with us using the following number:</p>
              <p className="font-medium text-ink">
                WhatsApp:{" "}
                <a
                  href="https://wa.me/918107035735"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal underline underline-offset-4 transition-colors hover:text-ink"
                >
                  +91 8107035735
                </a>
              </p>
              <p>
                When you contact us through WhatsApp, we may receive your phone number, profile
                information and any messages or attachments you choose to share.
              </p>
              <p>
                WhatsApp is a third-party communication platform operated by Meta. Your use of
                WhatsApp is also subject to its own privacy policy and terms of service.
              </p>
              <p>
                Elwoura does not control the independent data collection and processing practices of
                WhatsApp.
              </p>
            </PolicySection>

            <PolicySection number="06" title="Website Hosting and Third-Party Services">
              <p>
                Our website is deployed using Vercel and may also rely on other hosting,
                infrastructure and technology service providers to maintain its functionality.
              </p>
              <p>
                These providers may process certain technical information, such as IP addresses,
                browser information and server request data, as necessary to deliver, secure and
                maintain website services.
              </p>
              <p>
                We may also use third-party services for website functionality and communication.
              </p>
              <p>
                Such providers process information according to their respective privacy policies,
                terms and applicable arrangements.
              </p>
              <p>
                We encourage visitors to review the privacy policies of third-party platforms they
                interact with.
              </p>
            </PolicySection>

            <PolicySection number="07" title="Sharing of Information">
              <p>Elwoura respects the confidentiality of your personal information.</p>
              <p>We do not sell or rent your personal information to third parties.</p>
              <p>
                However, we may share limited information with trusted service providers when
                necessary to operate our website, manage enquiries or provide our services.
              </p>
              <p>
                Information may also be disclosed when required by applicable law or a valid legal
                request.
              </p>
            </PolicySection>

            <PolicySection number="08" title="Data Security">
              <p>
                We take reasonable steps to protect the information shared with us against
                unauthorised access, misuse, loss, alteration or disclosure.
              </p>
              <p>
                We aim to maintain appropriate security practices while handling personal
                information.
              </p>
              <p>
                However, no method of online communication or electronic storage can be guaranteed
                to be completely secure.
              </p>
            </PolicySection>

            <PolicySection number="09" title="Data Retention">
              <p>
                We retain personal information only for as long as reasonably necessary to respond
                to enquiries, maintain business communications, provide services or fulfil
                applicable legal obligations.
              </p>
              <p>
                When the information is no longer required, we take reasonable steps to delete or
                securely dispose of it, subject to applicable legal requirements.
              </p>
            </PolicySection>

            <PolicySection number="10" title="Your Privacy Rights">
              <p>Depending on applicable privacy laws, you may have the right to:</p>
              <ul className="list-disc space-y-2 pl-5 marker:text-teal">
                <li>Request access to your personal information.</li>
                <li>Request correction or updating of inaccurate information.</li>
                <li>Request deletion of your personal information, where applicable.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Raise concerns regarding how your personal information is handled.</li>
              </ul>
              <p>
                To exercise these rights or make a privacy-related request, you can contact us using
                the details provided below.
              </p>
              <p>We will review and respond to requests in accordance with applicable laws.</p>
            </PolicySection>

            <PolicySection number="11" title="Third-Party Websites">
              <p>Our website may contain links to external websites, platforms or services.</p>
              <p>
                These websites operate independently and may have their own privacy policies and
                data-handling practices.
              </p>
              <p>
                Elwoura is not responsible for the privacy practices or content of external
                websites. We encourage visitors to review the relevant policies before sharing
                personal information with third-party platforms.
              </p>
            </PolicySection>

            <PolicySection number="12" title="Changes to This Privacy Policy">
              <p>
                Elwoura may update this Privacy Policy from time to time to reflect changes in our
                business practices, website features or applicable legal requirements.
              </p>
              <p>Any updates will be published on this page along with the revised date.</p>
              <p>
                We encourage visitors to review this page periodically to stay informed about how
                their information is handled.
              </p>
            </PolicySection>

            <PolicySection number="13" title="Contact Us">
              <p>
                If you have any questions, concerns or requests regarding this Privacy Policy or the
                handling of your personal information, please contact us:
              </p>
              <dl className="grid gap-3 border-l-2 border-teal bg-alabaster/35 p-6 text-sm sm:grid-cols-[9rem_1fr]">
                <dt className="font-medium text-ink">Company Name</dt>
                <dd className="text-ink/85">Elwoura</dd>

                <dt className="font-medium text-ink">Email</dt>
                <dd>
                  <a
                    href="mailto:elwouramarketing@gmail.com"
                    className="text-teal underline underline-offset-4 transition-colors hover:text-ink"
                  >
                    elwouramarketing@gmail.com
                  </a>
                </dd>

                <dt className="font-medium text-ink">Website</dt>
                <dd>
                  <a
                    href="https://www.elwoura.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal underline underline-offset-4 transition-colors hover:text-ink"
                  >
                    https://www.elwoura.com
                  </a>
                </dd>

                <dt className="font-medium text-ink">WhatsApp</dt>
                <dd>
                  <a
                    href="https://wa.me/918107035735"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal underline underline-offset-4 transition-colors hover:text-ink"
                  >
                    +91 8107035735
                  </a>
                </dd>

                <dt className="font-medium text-ink">Location</dt>
                <dd className="text-ink/85">Udaipur, Rajasthan, India</dd>
              </dl>
              <p>We will make reasonable efforts to address your privacy-related concerns.</p>
            </PolicySection>

            <div className="border-t border-alabaster pt-8">
              <p className="font-display text-sm font-semibold tracking-widest text-ink">ELWOURA</p>
              <p className="mt-1 text-sm text-ink/70">
                Creative Strategy. Better Reach. Real Growth.
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
