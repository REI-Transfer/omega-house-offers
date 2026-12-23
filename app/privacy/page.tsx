import { Metadata } from "next"
import Link from "next/link"
import config from "@/lib/config"
import { buildBrand } from "@/lib/brand"
import { LEGAL_VERSION_LABEL } from "@/lib/consent"
import { LegalSection, LegalList } from "@/components/legal-section"
import { FooterLinks } from "@/components/polar/footer-links"

export const metadata: Metadata = {
  title: `${config.companyName} | Privacy Policy`,
}

export default function PrivacyPage() {
  const brand = buildBrand()
  const phone = brand.phoneDisplay
    ? <a href={`tel:${brand.phoneHref}`} className="text-[color:var(--brand-accent)] hover:underline">{brand.phoneDisplay}</a>
    : null
  const termsLink = <Link href="/terms" className="text-[color:var(--brand-accent)] hover:underline">Terms &amp; Conditions</Link>
  return (
    <main className="min-h-screen bg-white" style={{ ["--brand-accent" as string]: brand.accentColor }}>
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link href="/">
            {brand.logoUrl ? (
              <img src={brand.logoUrl} alt={brand.companyName} className="h-16 w-auto" />
            ) : (
              <span className="text-lg font-bold text-[#0F1D2F]">{brand.companyName}</span>
            )}
          </Link>
          <Link href="/" className="text-sm font-medium text-[color:var(--brand-accent)] hover:opacity-80 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-bold text-[#0F1D2F] mb-2">{brand.companyName} Privacy Policy</h1>
        <p className="text-sm text-[#5A6B7D] mb-10">Last updated: {LEGAL_VERSION_LABEL}</p>

        <LegalSection title="1. About This Policy">
          <p>
            This Privacy Policy explains how {brand.companyName} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) collects, uses and
            shares information when you visit this website, submit a form, or call, text or email us. It works together with
            our {termsLink}.
          </p>
        </LegalSection>

        <LegalSection title="2. Information We Collect">
          <p><strong className="text-[#0F1D2F]">Information you give us:</strong></p>
          <LegalList items={[
            "Your name, phone number and email address",
            "The property address, type, condition and listing status",
            "When you bought the property and whether it has a mortgage",
            "Your reason and timeline for selling, and anything else you choose to tell us",
            "Your calls, texts, voicemails and emails with us",
          ]} />
          <p><strong className="text-[#0F1D2F]">Information collected automatically:</strong></p>
          <LegalList items={[
            "IP address, browser and device type",
            "Pages you view, steps you complete on our form, and the ad or link that brought you here",
            "Cookies, pixels and similar identifiers",
          ]} />
          <p>
            <strong className="text-[#0F1D2F]">Information from other sources:</strong> we may look up a property in public records and similar
            sources, including ownership, estimated value, mortgage and listing information.
          </p>
        </LegalSection>

        <LegalSection title="3. How We Use Information">
          <LegalList items={[
            "Review your inquiry and decide whether we can make an offer",
            "Call, text and email you about your property, your inquiry and our services",
            "Run, protect and improve this website",
            "Measure our advertising and show ads to people who may be interested",
            "Prevent fraud, spam and misuse",
            "Keep records, including records of your consent, and meet legal obligations",
          ]} />
        </LegalSection>

        <LegalSection id="sms" title="4. Calls and Text Messages">
          <p>
            When you submit a form, you agree to be contacted as described in the{" "}
            <Link href="/terms#contact-consent" className="text-[color:var(--brand-accent)] hover:underline">contact consent section of our Terms</Link>.
            Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help.
          </p>
          <p>
            <strong className="text-[#0F1D2F]">
              We do not share mobile phone numbers or text message consent with third parties or affiliates for their own marketing.
            </strong>{" "}
            Service providers that help us deliver messages may use them only to do that work.
          </p>
          <p>We may monitor or record calls for quality, training and recordkeeping where the law allows, and will give notice where the law requires it.</p>
        </LegalSection>

        <LegalSection title="5. How We Share Information">
          <p>We do not sell your name, phone number or email address for money. We may share information with:</p>
          <LegalList items={[
            "Service providers who work for us, such as marketing, website hosting, customer records, phone, text, email and property data providers",
            "Advertising and measurement partners, such as Meta, as described in the next section",
            "People involved in a possible purchase of your property, such as title companies, lenders, contractors, attorneys, business partners or another buyer, when needed for that purchase",
            "Government agencies, courts or others when the law requires it, or to protect rights, safety and property",
            "A new owner, if our business is sold or merged",
          ]} />
        </LegalSection>

        <LegalSection title="6. Cookies and Advertising">
          <p>
            We and our partners use cookies, pixels (including the Meta Pixel) and similar tools to run this website, count visits
            and form submissions, and measure and improve our ads. We may send Meta and similar partners information about a visit
            or form submission, which may include contact information, so they can match it to an ad.
          </p>
          <p>
            You can block or delete cookies in your browser settings, and you can change your ad preferences in your Facebook and
            Instagram settings. Some parts of this website may not work without cookies.
          </p>
        </LegalSection>

        <LegalSection title="7. Your Choices and Rights">
          <LegalList items={[
            "Texts: reply STOP to any message.",
            "Emails: use the unsubscribe link.",
            "Calls: ask us not to call again.",
          ]} />
          <p>
            Depending on where you live, including Texas, you may have the right to ask for a copy of your personal information,
            correct it, delete it, or opt out of its sale or its use for targeted advertising. Contact us using the details below.
            We may need to confirm your identity first. If we deny a request, you can ask us to review that decision. We will not
            treat you unfairly for using these rights.
          </p>
        </LegalSection>

        <LegalSection title="8. How Long We Keep Information">
          <p>
            We keep information for as long as we need it for the purposes above, including to follow up on your inquiry, keep
            proof of consent and opt-out requests, resolve disputes and meet legal obligations.
          </p>
        </LegalSection>

        <LegalSection title="9. Security">
          <p>
            We use reasonable safeguards to protect personal information, but no website or method of transmission is completely
            secure. Please do not send Social Security numbers, bank details or passwords through our forms or by text.
          </p>
        </LegalSection>

        <LegalSection title="10. Children">
          <p>This website is for adults. We do not knowingly collect information from anyone under 18.</p>
        </LegalSection>

        <LegalSection title="11. Changes to This Policy">
          <p>We may update this policy by posting a new version here with a new date.</p>
        </LegalSection>

        <LegalSection title="12. Contact Us">
          <p>For privacy questions or requests, contact {brand.companyName}{phone ? <> at {phone}</> : null}.</p>
        </LegalSection>
      </div>

      <FooterLinks brand={brand} />
    </main>
  )
}
