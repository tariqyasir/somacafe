import { ReactNode } from 'react';

import { Collapse } from '@/components/atoms/common/Collapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';

export type BlockCaliforniaPrivacyPolicyProps = {
  className?: string;
  children?: string | ReactNode;
};

export const BlockCaliforniaPrivacyPolicy = ({
  className,
}: BlockCaliforniaPrivacyPolicyProps) => {
  return (
    <div className={className}>
      <Collapse title="Privacy Policy for California Residents">
        <CMSParagraph>
          <p>
            This Privacy Policy for California Residents supplements the
            information contained in the Company`&apos;`s privacy policy and
            applies solely to all visitors, users, and others who reside in the
            State of California (&quot;consumers&quot; or &quot;you&quot;). We
            adopt this notice to comply with the California Consumer Privacy Act
            of 2018 (CCPA) and any terms defined in the CCPA have the same
            meaning when used in this Policy.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Information We Collect">
        <CMSParagraph>
          <p>
            We collect information that identifies, relates to, describes,
            references, is reasonably capable of being associated with, or could
            reasonably be linked, directly or indirectly, with a particular
            consumer, household, or device (&quot;personal information&quot;).
            Personal information does not include:
          </p>
          <li className="indent-40">
            Publicly available information from government records.
          </li>
          <li className="indent-40">
            Deidentified or aggregated consumer information.
          </li>
          <li className="indent-40">
            Information excluded from the CCPA`&apos;`s scope, like:
          </li>
          <p>
            health or medical information covered by the Health Insurance
            Portability and Accountability Act of 1996 (HIPAA) and the
            California Confidentiality of Medical Information Act (CMIA),
            clinical trial data, or other qualifying research data;
          </p>
          <p>
            personal information covered by certain sector-specific privacy
            laws, including the Fair Credit Reporting Act (FCRA), the
            Gramm-Leach-Bliley Act (GLBA) or California Financial Information
            Privacy Act (FIPA), and the Driver`&apos;`s Privacy Protection Act
            of 1994.
          </p>
          <p>
            In particular, we could have collected the following categories of
            personal information from consumers within the last twelve (12)
            months:
          </p>
          <table className="table-auto  rounded-lg">
            <thead className="dark:bg-black-lighten bg-dark/10 text-primary">
              <tr>
                <th className="p-16">Category</th>
                <th className="p-16">Examples</th>
                <th className="p-16">Collected</th>
              </tr>
            </thead>
            <tbody className="p-16 space-x-16 bg-gray-100 dark:bg-black">
              <tr>
                <td className="p-16">A. Identifiers.</td>
                <td className="p-16">
                  A real name, alias, postal address, unique personal
                  identifier, online identifier, Internet Protocol address,
                  email address, account name, Social Security number,
                  driver`&apos;`s license number, passport number, or other
                  similar identifiers.
                </td>
                <td className="p-16">Yes.</td>
              </tr>
              <tr>
                <td className="p-16">
                  B. Personal information categories listed in the California
                  Customer Records statute (Cal. Civ. Code § 1798.80(e)).n
                </td>
                <td className="p-16">
                  name, signature, Social Security number, physical
                  characteristics or description, address, telephone number,
                  passport number, driver`&apos;`s license or state
                  identification card number, insurance policy number,
                  education, employment, employment history, bank account
                  number, credit card number, debit card number, or any other
                  financial information, medical information, or health
                  insurance information. Some personal information included in
                  this category may overlap with other categories.
                </td>
                <td className="p-16">Yes</td>
              </tr>
              <tr>
                <td className="p-16">
                  C. Protected classification characteristics under California
                  or federal law.
                </td>
                <td className="p-16">
                  Age (40 years or older), race, color, ancestry, national
                  origin, citizenship, religion or creed, marital status,
                  medical condition, physical or mental disability, sex
                  (including gender, gender identity, gender expression,
                  pregnancy or childbirth and related medical conditions),
                  sexual orientation, veteran or military status, genetic
                  information (including familial genetic information).
                </td>
                <td className="p-16">
                  Yes if you choose to provide it as part of your user profile
                  or user generated content.
                </td>
              </tr>
              <tr>
                <td>D. Commercial information.</td>
                <td className="p-16">
                  Records of personal property, products or services purchased,
                  obtained, or considered, or other purchasing or consuming
                  histories or tendencies.
                </td>
                <td className="p-16">Yes.</td>
              </tr>
              <tr>
                <td className="p-16">E. Biometric information.</td>
                <td className="p-16">
                  Genetic, physiological, behavioral, and biological
                  characteristics, or activity patterns used to extract a
                  template or other identifier or identifying information, such
                  as, fingerprints, faceprints, and voiceprints, iris or retina
                  scans, keystroke, gait, or other physical patterns, and sleep,
                  health, or exercise data.
                </td>
                <td className="p-16">
                  Yes if you choose to provide it as part of your user profile
                  or user generated content.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  F. Internet or other similar network activity.
                </td>
                <td className="p-16">
                  Browsing history, search history, information on a
                  consumer`&apos;`s interaction with a website, application, or
                  advertisement.
                </td>
                <td className="p-16">Yes.</td>
              </tr>
              <tr>
                <td className="p-16">G. Geolocation data.</td>
                <td className="p-16">
                  Physical location or movements or information which might be
                  able to ascertain physical location e.g. IP address.
                </td>
                <td className="p-16">Yes</td>
              </tr>
              <tr>
                <td className="p-16">H. Sensory data.</td>
                <td className="p-16">
                  Audio, electronic, visual, thermal, olfactory, or similar
                  information.
                </td>
                <td className="p-16">
                  Yes, if you choose to provide it as part of your user profile
                  or user generated content.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  I. Professional or employment-related information.
                </td>
                <td className="p-16">
                  Current or past job history or performance evaluations.
                </td>
                <td className="p-16">
                  Yes, if you choose to provide it as part of your user profile
                  or user generated content.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  J. Non-public education information (per the Family
                  Educational Rights and Privacy Act (20 U.S.C. Section 1232g,
                  34 C.F.R. Part 99)).
                </td>
                <td className="p-16">
                  Education records directly related to a student maintained by
                  an educational institution or party acting on its behalf, such
                  as grades, transcripts, class lists, student schedules,
                  student identification codes, student financial information,
                  or student disciplinary records.
                </td>
                <td className="p-16">
                  Yes, if you choose to provide it as part of their user profile
                  or user generated content.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  K. Inferences drawn from other personal information.
                </td>
                <td className="p-16">
                  Profile reflecting a person`&apos;`s preferences,
                  characteristics, psychological trends, predispositions,
                  behavior, attitudes, intelligence, abilities, and aptitudes.
                </td>
                <td className="p-16">No.</td>
              </tr>
            </tbody>
          </table>
          <p>
            We obtain the categories of personal information listed above from
            the following categories of sources:
          </p>
          <li className="indent-40">
            Directly from you. For example, from forms you complete, video,
            photos, and text information which you post, products and services
            you purchase, and communications you make with us.
          </li>
          <li className="indent-40">
            Indirectly from you. For example, from observing your actions on our
            website.
          </li>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Use of Personal Information">
        <CMSParagraph>
          <p>
            We do not sell user information. We may use or disclose the personal
            information we collect for one or more of the following purposes:
          </p>
          <li className="indent-40">
            To fulfill or meet the reason you provided the information. For
            example, if you share your name and contact information to request a
            price quote or ask a question about our products or services, we
            will use that personal information to respond to your inquiry. If
            you provide your personal information to purchase a product or
            service, we will use that information to process your payment and
            facilitate delivery. We may also save your information to facilitate
            new product orders or process returns.
          </li>
          <li className="indent-40">
            To provide, support, personalize, and develop our Website, products,
            and services.
          </li>
          <li className="indent-40">
            To create, maintain, customize, and secure your account with us.
          </li>
          <li className="indent-40">
            To process your requests, purchases, transactions, and payments and
            prevent transactional fraud.
          </li>
          <li className="indent-40">
            To provide you with support and to respond to your inquiries,
            including to investigate and address your concerns and monitor and
            improve our responses.
          </li>
          <li className="indent-40">
            To personalize your website experience and to deliver content and
            product and service offerings relevant to your interests, including
            targeted offers and ads through our website, third-party sites, and
            via email or text message (with your consent, where required by
            law).
          </li>
          <li className="indent-40">
            To help maintain the safety, security, and integrity of our website,
            products and services, databases and other technology assets, and
            business.
          </li>
          <li className="indent-40">
            For testing, research, analysis, and product development, including
            to develop and improve our website, products, and services.
          </li>
          <li className="indent-40">
            To respond to law enforcement requests and as required by applicable
            law, court order, or governmental regulations.
          </li>
          <li className="indent-40">
            As described to you when collecting your personal information or as
            otherwise set forth in the CCPA.
          </li>
          <li className="indent-40">
            To evaluate or conduct a merger, divestiture, restructuring,
            reorganization, dissolution, or other sale or transfer of some or
            all of our assets, whether as a going concern or as part of
            bankruptcy, liquidation, or similar proceeding, in which personal
            information held by us about our website and our users is among the
            assets transferred.
          </li>
          <p>
            We will not collect additional categories of personal information or
            use the personal information we collected for materially different,
            unrelated, or incompatible purposes without providing you notice.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Sharing Personal Information">
        <CMSParagraph>
          <p>
            We may share your personal information by disclosing it to a third
            party for a business purpose. We only make these business purpose
            disclosures under written contracts that describe the purposes,
            require the recipient to keep the personal information confidential,
            and prohibit using the disclosed information for any purpose except
            performing the contract. In the preceding twelve (12) months,
            Company has disclosed personal information for a business purpose to
            the categories of third parties indicated in the chart below.
          </p>
          <p>
            We do not sell your personal information. For more on your personal
            information sale rights, see Personal Information Sales Opt-Out and
            Opt-In Rights.
          </p>
          <table className="table-auto  rounded-lg">
            <thead className="dark:bg-black-lighten bg-dark/10 text-primary">
              <tr>
                <th className="p-16">Personal Information Category</th>
                <th className="p-16">Business Purpose Disclosures</th>
              </tr>
            </thead>
            <tbody className="p-16 space-x-16 bg-gray-100 dark:bg-black">
              <tr>
                <td className="p-16">A. Identifiers.</td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  B: California Customer Records personal information
                  categories.
                </td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  C: Protected classification characteristics under California
                  or federal law.
                </td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">D: Commercial information.</td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">E: Biometric information</td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  F: Internet or other similar network activity.
                </td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  G: Geolocation data (such as IP address)
                </td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">H: Sensory data.</td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  I: Professional or employment-related information.
                </td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">J: Non-public education information.</td>
                <td className="p-16">
                  Affiliates, vendors, consultants and other service providers.
                  Professional advisors and consultants. Law enforcement.
                </td>
              </tr>
              <tr>
                <td className="p-16">
                  K: Inferences drawn from other personal information.
                </td>
                <td className="p-16">Not applicable</td>
              </tr>
            </tbody>
          </table>
          <b>Reselling Personal Information</b>
          <p>
            The CCPA prohibits a third party from reselling personal information
            unless you have received explicit notice and an opportunity to
            opt-out of further sales. We do not sell your personal information
            and to our knowledge none of our service providers sell your
            personal information. If at any future time we do sell users’
            personal information you will be afforded the opportunity to opt-out
            and we will provide a clear and conspicuous link on soma.cafe that
            will enable you to opt-out.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Your Rights and Choices">
        <CMSParagraph>
          <p>
            The CCPA provides consumers (California residents) with specific
            rights regarding their personal information. This section describes
            your CCPA rights and explains how to exercise those rights.
          </p>
          <b>Right to Know and Data Portability</b>
          <p>
            You have the right to request that we disclose certain information
            to you about our collection and use of your personal information
            over the past 12 months (the `&quot;`,right to know`&quot;`,). Once
            we receive your request and confirm your identity (see Exercising
            Your Rights to Know or Delete), we will disclose to you:
          </p>
          <li className="indent-40">
            The categories of personal information we collected about you.
          </li>
          <li className="indent-40">
            The categories of sources for the personal information we collected
            about you.
          </li>
          <li className="indent-40">
            Our business or commercial purpose for collecting or selling that
            personal information.
          </li>
          <li className="indent-40">
            The categories of third parties with whom we share that personal
            information.
          </li>
          <li className="indent-40">
            If we sold or disclosed your personal information for a business
            purpose, two separate lists disclosing:
          </li>
          <p>
            sales, identifying the personal information categories that each
            category of recipient purchased; and
          </p>
          <p>
            disclosures for a business purpose, identifying the personal
            information categories that each category of recipient obtained.
          </p>
          <li className="indent-40">
            The specific pieces of personal information we collected about you
            (also called a data portability request).
          </li>
          <b>Right to Delete</b>
          <p>
            You have the right to request that we delete any of your personal
            information that we collected from you and retained, subject to
            certain exceptions (the `&quot;`right to delete`&quot;`). Once we
            receive your request and confirm your identity (see Exercising Your
            Rights to Know or Delete), we will review your request to see if an
            exception allowing us to retain the information applies. We may deny
            your deletion request if retaining the information is necessary for
            us or our service provider(s) to:
          </p>
          <li className="indent-40">
            Complete the transaction for which we collected the personal
            information, provide a good or service that you requested, take
            actions reasonably anticipated within the context of our ongoing
            business relationship with you, fulfill the terms of a written
            warranty or product recall conducted in accordance with federal law,
            or otherwise perform our contract with you.
          </li>
          <li className="indent-40">
            Detect security incidents, protect against malicious, deceptive,
            fraudulent, or illegal activity, or prosecute those responsible for
            such activities.
          </li>
          <li className="indent-40">
            Debug products to identify and repair errors that impair existing
            intended functionality.
          </li>
          <li className="indent-40">
            {' '}
            Exercise free speech, ensure the right of another consumer to
            exercise their free speech rights, or exercise another right
            provided for by law.
          </li>
          <li className="indent-40">
            Comply with the California Electronic Communications Privacy Act
            (Cal. Penal Code § 1546 et. seq.).
          </li>
          <li className="indent-40">
            Engage in public or peer-reviewed scientific, historical, or
            statistical research in the public interest that adheres to all
            other applicable ethics and privacy laws, when the
            information`&apos;`,s deletion may likely render impossible or
            seriously impair the research`&apos;`,s achievement, if you
            previously provided informed consent.
          </li>
          <li className="indent-40">
            Enable solely internal uses that are reasonably aligned with
            consumer expectations based on your relationship with us.
          </li>
          <li className="indent-40">Comply with a legal obligation.</li>
          <li className="indent-40">
            {' '}
            Make other internal and lawful uses of that information that are
            compatible with the context in which you provided it.
          </li>
          <p>
            We will delete or deidentify personal information not subject to one
            of these exceptions from our records and will direct our service
            providers to take similar action.
          </p>
          <b>Exercising Your Rights to Know or Delete</b>
          <p>
            To exercise your rights to know or delete described above, please
            submit a request by (preferred) e-mailing us at privacy@soma.cafe.
          </p>
          <p>
            Only you, or someone legally authorized to act on your behalf, may
            make a request to know or delete related to your personal
            information.
          </p>
          <p>
            You may also make a request to know or delete on behalf of your
            child, in which case we will require proof of identity and proof of
            account ownership.
          </p>
          <p>
            You may only submit a request to know twice within a 12-month
            period. Your request to know or delete must:
          </p>
          <li className="indent-40">
            Provide sufficient information that allows us to reasonably verify
            you are the person about whom we collected personal information or
            an authorized representative.
          </li>
          <li className="indent-40">
            Describe your request with sufficient detail that allows us to
            properly understand, evaluate, and respond to it.
          </li>
          <p>
            We cannot respond to your request or provide you with personal
            information if we cannot verify your identity or authority to make
            the request and confirm the personal information relates to you.
          </p>
          <p>
            You do not need to create an account with us to submit a request to
            know or delete. However, we do consider requests made through your
            password protected account sufficiently verified when the request
            relates to personal information associated with that specific
            account.
          </p>
          <p>
            We will only use personal information provided in the request to
            verify the requestor`&apos;`,s identity or authority to make it.
          </p>
          <p>
            For instructions on exercising your sale opt-out or opt-in rights,
            see Personal Information Sales Opt-Out and Opt-In Rights.
          </p>
          <b>Response Timing and Format</b>
          <p>
            We will confirm receipt of your request within ten (10) business
            days. If you do not receive confirmation within the 10-day
            timeframe, please contact us at privacy@soma.cafe.
          </p>
          <p>
            We endeavor to substantively respond to a verifiable consumer
            request within forty-five (45) days of its receipt. If we require
            more time (up to another 45 days), we will inform you of the reason
            and extension period in writing.
          </p>
          <p>
            If you have an account with us, we will deliver our written response
            to that account [ via the contact address associated with that
            account]. If you do not have an account with us, we will deliver our
            written response by mail or electronically, at your option.
          </p>
          <p>
            Any disclosures we provide will only cover the 12-month period
            preceding our receipt of your request. The response we provide will
            also explain the reasons we cannot comply with a request, if
            applicable. For data portability requests, we will select a format
            to provide your personal information that is readily useable and
            should allow you to transmit the information from one entity to
            another entity without hindrance.
          </p>
          <p>
            We do not charge a fee to process or respond to your verifiable
            consumer request unless it is excessive, repetitive, or manifestly
            unfounded. If we determine that the request warrants a fee, we will
            tell you why we made that decision and provide you with a cost
            estimate before completing your request.
          </p>
          <b>Personal Information Sales Opt-Out and Opt-In Rights</b>
          <p>
            If you are age 16 or older, you have the right to direct us to not
            sell your personal information at any time (the `&quot;`,right to
            opt-out`&quot;`,). We do not sell the personal information of any
            user. If in the future we decide to sell personal information, we
            will afford you with a right to opt-out and will provide an opt-out
            link in this CCPA Privacy Policy.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Non-Discrimination">
        <CMSParagraph>
          <p>
            You have a right not to receive discriminatory treatment for
            exercising your CCPA rights and we will not discriminate against you
            for exercising any of your CCPA rights. Unless permitted by the
            CCPA, we will not:
          </p>
          <li className="indent-40">Deny you goods or services.</li>
          <li className="indent-40">
            Charge you different prices or rates for goods or services,
            including through granting discounts or other benefits, or imposing
            penalties.
          </li>
          <li className="indent-40">
            Provide you a different level or quality of goods or services.
          </li>
          <li className="indent-40">
            Suggest that you may receive a different price or rate for goods or
            services or a different level or quality of goods or services.
          </li>
        </CMSParagraph>
      </Collapse>
      <Collapse title="CCPA Rights Request Met">
        <CMSParagraph>
          <p>
            Metrics regarding the consumer rights requests we received from
            California residents up until June 5, 2021 appear in the following
            chart:
          </p>
          <table className="table-auto  rounded-lg">
            <thead className="dark:bg-black-lighten bg-dark/10 text-primary">
              <tr>
                <th className="p-16">Request Type</th>
                <th className="p-16">Received</th>
                <th className="p-16">Granted (in whole or in part)</th>
                <th className="p-16">Denied</th>
                <th className="p-16">Mean Days to Respond</th>
              </tr>
            </thead>
            <tbody className="p-16 space-x-16 bg-gray-100 dark:bg-black">
              <tr>
                <td className="p-16">Requests to Know</td>
                <td className="p-16">0</td>
                <td className="p-16">0</td>
                <td className="p-16">0</td>
                <td className="p-16">N/A</td>
              </tr>
              <tr>
                <td className="p-16">Requests to Delete</td>
                <td className="p-16">0</td>
                <td className="p-16">0</td>
                <td className="p-16">0</td>
                <td className="p-16">N/A</td>
              </tr>
              <tr>
                <td className="p-16">
                  Requests to Opt-Out of Personal Information Sales
                </td>
                <td className="p-16">N/A</td>
                <td className="p-16">N/A</td>
                <td className="p-16">N/A</td>
                <td className="p-16">N/A</td>
              </tr>
            </tbody>
          </table>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Other California Privacy Rights">
        <CMSParagraph>
          <p>
            California`&apos;`,s `&apos;`,Shine the Light`&apos;`, law (Civil
            Code Section § 1798.83) permits users of our Website that are
            California residents to request certain information regarding our
            disclosure of personal information to third parties for their direct
            marketing purposes. To make such a request, please write to us at
            privacy@soma.cafe.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Changes to Our Privacy Policy">
        <CMSParagraph>
          <p>
            We reserve the right to amend this privacy policy at our discretion
            and at any time. When we make changes to this privacy policy, we
            will post the updated notice on the website and update the
            notice`&apos;`,s effective date. Your continued use of our website
            following the posting of changes constitutes your acceptance of such
            changes.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Contact Information">
        <CMSParagraph>
          <p>
            If you have any questions or comments about this notice, the ways in
            which SOMA CAFE INC collects and uses your information described
            here and in the Privacy Policy, your choices and rights regarding
            such use, or wish to exercise your rights under California law,
            please do not hesitate to contact us at privacy@soma.cafe.
          </p>
        </CMSParagraph>
      </Collapse>
    </div>
  );
};
