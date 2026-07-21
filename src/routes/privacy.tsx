import React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StructuredData, breadcrumbSchema } from '~/components/StructuredData'
import FadeIn from "~/components/FadeIn";
import SectionHeader from "~/components/SectionHeader";
import AsciiFrame from "~/components/AsciiFrame";
import { ArrowLeft } from "lucide-react";
import { seo, canonicalLink } from "~/utils/seo";

export const Route = createFileRoute("/privacy")({
  head: () => {
    const { meta } = seo({
      title: "Privacy Policy | Fawwaz Fahmi",
      description:
        "Privacy policy for wazfahmi.site - Learn how we collect, use, and protect your data.",
      url: "/privacy",
    });
    return {
      meta,
      links: [canonicalLink("/privacy")],
    };
  },
  component: Privacy,
});

function Privacy() {
  const lastUpdated = "January 2025";

  return (
    <div className="min-h-screen bg-background">

      <StructuredData

        data={breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Privacy', url: '/privacy' }])}

      />
      <div className="px-6 lg:px-[20vw] py-16">
        {/* Back Link */}
        <FadeIn>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-pink-500 active:text-pink-500 transition-colors mb-8 group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 group-active:-translate-x-1 transition-transform"
            />
            {"<< BACK_TO_HOME"}
          </Link>
        </FadeIn>

        <SectionHeader
          title="Privacy Policy"
          subtitle={`Last updated: ${lastUpdated}`}
          ascii={`╔═══════════════╗\n║ PRIVACY.DAT   ║\n╚═══════════════╝`}
        />

        <FadeIn delay={100}>
          <AsciiFrame title="PRIVACY_POLICY" className="mt-12 bg-background">
            <div className="p-8 font-mono text-sm space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="font-press-start text-base mb-4 text-pink-500">
                  {">>"} INTRODUCTION
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Welcome to wazfahmi.site. I respect your privacy and am committed
                  to protecting any personal data you share with me. This
                  privacy policy explains how I collect, use, and safeguard your
                  information when you visit my portfolio website.
                </p>
              </section>

              {/* Data Collection */}
              <section>
                <h2 className="font-press-start text-base mb-4 text-pink-500">
                  {">>"} DATA_COLLECTION
                </h2>
                <div className="text-muted-foreground space-y-4">
                  <p className="leading-relaxed">
                    I collect information in the following ways:
                  </p>
                  <div className="border-l-2 border-foreground/20 pl-4 space-y-3">
                    <div>
                      <p className="text-foreground font-semibold">
                        Contact Form Submissions
                      </p>
                      <p>
                        When you use the contact form, I collect your name,
                        email address, and message content. This information is
                        used solely to respond to your inquiry.
                      </p>
                    </div>
                    <div>
                      <p className="text-foreground font-semibold">
                        Analytics Data
                      </p>
                      <p>
                        I use Google Analytics 4 to understand how visitors
                        interact with my website. This includes anonymized data
                        such as pages visited, time spent on site, device type,
                        and general geographic location. This data helps me
                        improve the website experience.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Cookies */}
              <section>
                <h2 className="font-press-start text-base mb-4 text-pink-500">
                  {">>"} COOKIES
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  This website uses cookies for analytics purposes through
                  Google Analytics. Cookies are small text files stored on your
                  device that help analyze web traffic. You can control cookies
                  through your browser settings. Disabling cookies may affect
                  some features of the website.
                </p>
              </section>

              {/* Data Usage */}
              <section>
                <h2 className="font-press-start text-base mb-4 text-pink-500">
                  {">>"} DATA_USAGE
                </h2>
                <div className="text-muted-foreground space-y-2">
                  <p className="leading-relaxed">Your data is used to:</p>
                  <ul className="space-y-1 ml-4">
                    <li className="flex gap-2">
                      <span className="text-pink-500">{">"}</span> Respond to
                      your contact form inquiries
                    </li>
                    <li className="flex gap-2">
                      <span className="text-pink-500">{">"}</span> Analyze
                      website traffic and usage patterns
                    </li>
                    <li className="flex gap-2">
                      <span className="text-pink-500">{">"}</span> Improve
                      website content and user experience
                    </li>
                  </ul>
                </div>
              </section>

              {/* Data Protection */}
              <section>
                <h2 className="font-press-start text-base mb-4 text-pink-500">
                  {">>"} DATA_PROTECTION
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  I implement appropriate security measures to protect your
                  personal information. Contact form submissions are transmitted
                  securely and stored only as long as necessary to respond to
                  your inquiry. I do not sell, trade, or rent your personal
                  information to third parties.
                </p>
              </section>

              {/* Third Party Services */}
              <section>
                <h2 className="font-press-start text-base mb-4 text-pink-500">
                  {">>"} THIRD_PARTY_SERVICES
                </h2>
                <div className="text-muted-foreground space-y-4">
                  <p className="leading-relaxed">
                    This website uses the following third-party services:
                  </p>
                  <div className="border-l-2 border-foreground/20 pl-4 space-y-3">
                    <div>
                      <p className="text-foreground font-semibold">
                        Google Analytics
                      </p>
                      <p>
                        For website analytics.{" "}
                        <a
                          href="https://policies.google.com/privacy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-pink-500 hover:underline"
                        >
                          Google's Privacy Policy
                        </a>
                      </p>
                    </div>
                    <div>
                      <p className="text-foreground font-semibold">Resend</p>
                      <p>
                        For email delivery of contact form submissions.{" "}
                        <a
                          href="https://resend.com/legal/privacy-policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-pink-500 hover:underline"
                        >
                          Resend's Privacy Policy
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Your Rights */}
              <section>
                <h2 className="font-press-start text-base mb-4 text-pink-500">
                  {">>"} YOUR_RIGHTS
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  You have the right to request access to, correction of, or
                  deletion of any personal data I hold about you. To exercise
                  these rights, please contact me using the contact form or
                  email address provided on this website.
                </p>
              </section>

              {/* Contact */}
              <section>
                <h2 className="font-press-start text-base mb-4 text-pink-500">
                  {">>"} CONTACT
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about this privacy policy or how
                  your data is handled, please reach out through the{" "}
                  <Link
                    to="/"
                    hash="contact"
                    className="text-pink-500 hover:underline"
                  >
                    contact form
                  </Link>{" "}
                  on this website.
                </p>
              </section>

              {/* Footer */}
              <div className="pt-6 border-t border-dashed border-foreground/10 text-xs text-muted-foreground/60">
                <p>
                  [ END_OF_DOCUMENT | LAST_MODIFIED:{" "}
                  {lastUpdated.toUpperCase().replace(" ", "_")} ]
                </p>
              </div>
            </div>
          </AsciiFrame>
        </FadeIn>
      </div>
    </div>
  );
}
