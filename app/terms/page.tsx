import { Metadata } from "next"
import Link from "next/link"
import config from "@/lib/config"
import { buildBrand } from "@/lib/brand"
import { LEGAL_VERSION_LABEL } from "@/lib/consent"
import { LegalSection, LegalList } from "@/components/legal-section"
import { FooterLinks } from "@/components/polar/footer-links"

export const metadata: Metadata = {
  title: `${config.companyName} | Terms & Conditions`,
}

export default function TermsPage() {
  const brand = buildBrand()
  const phone = brand.phoneDisplay
    ? <a href={`tel:${brand.phoneHref}`} className="text-[color:var(--brand-accent)] hover:underline">{brand.phoneDisplay}</a>
    : null
  const privacyLink = <Link href="/privacy" className="text-[color:var(--brand-accent)] hover:underline">Privacy Policy</Link>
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
        <h1 className="text-3xl font-bold text-[#0F1D2F] mb-2">{brand.companyName} Terms &amp; Conditions</h1>
        <p className="text-sm text-[#5A6B7D] mb-10">Last updated: {LEGAL_VERSION_LABEL}</p>

        <LegalSection title="1. Agreement to These Terms">
          <p>
            These Terms &amp; Conditions (&quot;Terms&quot;) are an agreement between you and {brand.companyName} (&quot;we,&quot;
            &quot;us,&quot; or &quot;our&quot;). By using this website or submitting a form, you agree to these Terms and to our{" "}
            {privacyLink}. If you do not agree, please do not use this website or submit a form.
          </p>
          <p>You agree that submitting a form on this website is your electronic signature and has the same effect as signing on paper.</p>
        </LegalSection>

        <LegalSection id="contact-consent" title="2. Consent to Calls, Texts and Emails">
          <p>
            By submitting a form with your contact information, you give {brand.companyName}, and the service providers
            acting for us, your express written consent to contact you at the phone number and email address you provide,
            about your property, your inquiry and our services, including marketing. This contact may include:
          </p>
          <LegalList items={[
            "Live phone calls",
            "Calls and text messages sent using automated technology, including an automatic telephone dialing system",
            "Calls or voicemails that use a prerecorded or artificial voice",
            "Emails",
          ]} />
          <p>You also agree that:</p>
          <LegalList items={[
            "We may contact you even if your number is on a federal, state or company Do Not Call list, until you ask us to stop.",
            "Consent is not a condition of selling a property or of buying any goods or services.",
            "Message frequency varies. Message and data rates may apply.",
            "You are the owner or regular user of the phone number you provide, and you will tell us if it changes.",
            "Mobile carriers are not liable for delayed or undelivered messages.",
          ]} />
          <p>
            <strong className="text-[#0F1D2F]">How to stop.</strong> You can withdraw consent at any time in any reasonable way. Reply STOP
            to any text, use the unsubscribe link in any email, tell us on a call{phone ? <>, or call {phone}</> : null}. Reply HELP to a text for
            help. We may send one message confirming that you opted out.
          </p>
        </LegalSection>

        <LegalSection title="3. What We Do">
          <p>
            {brand.companyName} is a real estate investment company that makes cash offers on residential properties. We are
            looking to buy for our own business purposes and intend to make a profit. We may buy a property ourselves, or we may
            assign our contract to another buyer where the law allows.
          </p>
          <p>
            Unless we tell you otherwise in writing, we do not represent you as a real estate agent or broker. Nothing on this
            website is legal, tax, financial or foreclosure advice. You are free to speak with an attorney, tax advisor, agent
            or housing counselor before you sign anything.
          </p>
        </LegalSection>

        <LegalSection title="4. No Obligation and No Guarantee">
          <p>
            Submitting a form does not require you to sell or us to buy. Nothing on this website is an offer to buy your property.
            We may decline any inquiry, for any lawful reason.
          </p>
          <p>
            Any price or estimate we discuss is preliminary until both sides sign a written purchase agreement, and it can change
            after we review the property, its title and its condition. Offer times and closing dates are goals, not guarantees.
            Our offer may be lower than what you could get by listing the property on the open market. If a signed purchase
            agreement conflicts with these Terms, the purchase agreement controls.
          </p>
        </LegalSection>

        <LegalSection title="5. Your Information">
          <p>By submitting a form, you confirm that:</p>
          <LegalList items={[
            "You are at least 18 years old",
            "You own the property, or you have the legal right to discuss selling it",
            "The information you give is true and complete to the best of your knowledge",
            "The contact information is your own, or you have permission to provide it",
            "You are not under an active listing agreement with a real estate agent for the property, or you will tell us about it",
          ]} />
          <p>
            You allow us to look up the property in public records and similar sources, and to use what we find to review your
            inquiry.
          </p>
        </LegalSection>

        <LegalSection title="6. Acceptable Use">
          <p>
            You agree not to submit false information or another person&apos;s information without permission, use bots or
            automated tools on this website, interfere with how it works, or use it for anything unlawful.
          </p>
        </LegalSection>

        <LegalSection title="7. Website Content">
          <p>
            The text, graphics, logos and images on this website belong to {brand.companyName} or are used with permission. You
            may not copy or reuse them without our written consent. Testimonials and examples reflect individual experiences.
            Your results may be different.
          </p>
        </LegalSection>

        <LegalSection title="8. Outside Services">
          <p>
            This website uses or links to services run by other companies. We do not control those services and are not
            responsible for their content, availability or privacy practices.
          </p>
        </LegalSection>

        <LegalSection title="9. No Warranties">
          <p>
            This website is provided &quot;as is&quot; and &quot;as available.&quot; To the fullest extent the law allows, we make no
            warranties of any kind, express or implied, including that the website will be accurate, error free or always
            available.
          </p>
        </LegalSection>

        <LegalSection title="10. Limitation of Liability">
          <p>
            To the fullest extent the law allows, {brand.companyName}, its owners, employees and service providers are not liable
            for any indirect, incidental, special, consequential or punitive damages arising from this website, your inquiry or
            our communications with you. Our total liability for any claim covered by these Terms will not exceed one hundred
            dollars ($100). These limits do not apply where the law does not allow them.
          </p>
        </LegalSection>

        <LegalSection title="11. Indemnification">
          <p>
            To the extent the law allows, you agree to cover losses and reasonable costs we incur from a third party&apos;s claim
            caused by false information you submitted, by submitting someone else&apos;s contact information without permission,
            or by your breach of these Terms.
          </p>
        </LegalSection>

        <LegalSection id="disputes" title="12. Disputes, Arbitration and Class Action Waiver">
          <p><strong className="text-[#0F1D2F]">Please read this section carefully. It affects your legal rights.</strong></p>
          <p>
            <strong className="text-[#0F1D2F]">Talk to us first.</strong> Before starting a claim, you and we agree to give the other side
            written notice and 30 days to try to resolve it.
          </p>
          <p>
            <strong className="text-[#0F1D2F]">Arbitration.</strong> If that does not resolve it, any dispute arising from these Terms, this
            website, your inquiry or our calls, texts or emails to you will be decided by binding individual arbitration, not in
            court. The American Arbitration Association will administer it under its Consumer Arbitration Rules, and the Federal
            Arbitration Act applies. The arbitration can take place by phone, by video or in the county where you live. Either of
            us may instead bring an individual claim in small claims court.
          </p>
          <p>
            <strong className="text-[#0F1D2F]">No class actions or jury trials.</strong> You and we agree to bring claims only individually, and
            not as part of a class, collective or representative action. You and we each give up the right to a jury trial for any
            dispute covered by this section.
          </p>
          <p>
            <strong className="text-[#0F1D2F]">Your right to opt out.</strong> You can opt out of this section within 30 days of first submitting a
            form by contacting us{phone ? <> at {phone}</> : null} with your name, phone number and a statement that you opt out of
            arbitration. Opting out will not affect your inquiry.
          </p>
          <p>
            If the class action waiver cannot be enforced for a claim, that claim will be decided in court and not in arbitration.
            This section does not cover disputes about a signed purchase agreement, which follow that agreement.
          </p>
        </LegalSection>

        <LegalSection title="13. Governing Law">
          <p>
            Texas law governs these Terms, without regard to its conflict of law rules, except where federal law or the consumer
            protection law of your home state applies.
          </p>
        </LegalSection>

        <LegalSection title="14. Changes and Other Terms">
          <p>
            We may update these Terms by posting a new version here with a new date. The version posted when you submit a form
            applies to that submission. If any part of these Terms cannot be enforced, the rest stays in effect. If we do not
            enforce a term right away, we do not give up the right to enforce it later. These Terms and the {privacyLink} are the
            entire agreement about your use of this website.
          </p>
        </LegalSection>

        <LegalSection title="15. Contact">
          <p>Questions about these Terms? Contact {brand.companyName}{phone ? <> at {phone}</> : null}.</p>
        </LegalSection>
      </div>

      <FooterLinks brand={brand} />
    </main>
  )
}
