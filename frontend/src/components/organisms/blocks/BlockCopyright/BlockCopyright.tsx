import { ReactNode } from 'react';

import { Collapse } from '@/components/atoms/common/Collapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';

export type BlockCopyrightProps = {
  className?: string;
  children?: string | ReactNode;
};

export const BlockCopyright = ({ className }: BlockCopyrightProps) => {
  return (
    <div className={className}>
      <Collapse title="Soma Cafe – Copyright Policy">
        <CMSParagraph>
          <p>
            Somatek Corporation and its website Soma.Cafe are in compliance with
            17 U.S.C. § 512 and the Digital Millennium Copyright Act
            (`”`DMCA`”`). It is our policy to respond to any infringement
            notices and take appropriate actions under the Digital Millennium
            Copyright Act (`”`DMCA`”`) and other applicable intellectual
            property laws.
          </p>

          <p>
            If your copyrighted material has been posted on SOMA.CAFE or if
            links to your copyrighted material are returned through our search
            engine and you want this material removed, you must provide a
            written communication that details the information listed in the
            following section. Please be aware that you will be liable for
            damages (including costs and attorneys`&apos;` fees) if you
            misrepresent information listed on our site that is infringing on
            your copyrights. We suggest that you first contact an attorney for
            legal assistance on this matter.
          </p>
          <p>
            The following elements must be included in your copyright
            infringement claim:
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Copyright Infringement Claim Process">
        <CMSParagraph>
          <p>
            If your copyrighted material has been posted on SOMA.CAFE or if
            links to your copyrighted material are returned through our search
            engine and you want this material removed, you must provide a
            written communication that details the information listed in the
            following section. Please be aware that you will be liable for
            damages (including costs and attorneys`&apos;` fees) if you
            misrepresent information listed on our site that is infringing on
            your copyrights. We suggest that you first contact an attorney for
            legal assistance on this matter.
          </p>
          <p>
            The following elements must be included in your copyright
            infringement claim:
          </p>
          <li className="indent-40">
            Provide evidence of the authorized person to act on behalf of the
            owner of an exclusive right that is allegedly infringed.
          </li>
          <li className="indent-40">
            Provide sufficient contact information so that we may contact you.
            You must also include a valid email address.
          </li>
          <li className="indent-40">
            {' '}
            You must identify in sufficient detail the copyrighted work claimed
            to have been infringed and including at least one search term under
            which the material appears in Soma Café search results.
          </li>
          <li className="indent-40">
            A statement that the complaining party has a good faith belief that
            use of the material in the manner complained of is not authorized by
            the copyright owner, its agent, or the law.
          </li>
          <li className="indent-40">
            A statement that the information in the notification is accurate,
            and under penalty of perjury, that the complaining party is
            authorized to act on behalf of the owner of an exclusive right that
            is allegedly infringed.
          </li>
          <li className="indent-40">
            Must be signed by the authorized person to act on behalf of the
            owner of an exclusive right that is allegedly being infringed.
          </li>
          <p>Send the infringement notice to copyright@soma.cafe </p>
          <p>
            Please allow 1-3 business days for an email response. Note that
            emailing your complaint to other parties such as our Internet
            Service Provider will not expedite your request and may result in a
            delayed response due to the complaint not properly being filed.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Copyright Counter Claim Process">
        <CMSParagraph>
          <p>
            If you believe that material you posted on SOMA.CAFE was removed or
            access to it was disabled by mistake or misidentification, you may
            file a counter notification with us (a “Counter Notice”) by
            submitting written notification to Somatek Corporation, Inc.
            Pursuant to the DMCA, the Counter Notice must include substantially
            the following:
          </p>
          <li className="indent-40">Your physical or electronic signature.</li>
          <li className="indent-40">
            An identification of the material that has been removed or to which
            access has been disabled and the location at which the material
            appeared before it was removed or access disabled.
          </li>
          <li className="indent-40">
            Adequate information by which we can contact you (including your
            name, postal address, telephone number, and, if available, email
            address).
          </li>
          <li className="indent-40">
            A statement under penalty of perjury by you that you have a good
            faith belief that the material identified above was removed or
            disabled as a result of a mistake or misidentification of the
            material to be removed or disabled.
          </li>
          <li className="indent-40">
            {' '}
            A statement that you will consent to the jurisdiction of the Federal
            District Court for the judicial district in which your address is
            located (or if you reside outside the United States for any judicial
            district in which the Website may be found) and that you will accept
            service from the person (or an agent of that person) who provided
            the Website with the complaint at issue.
          </li>
          <p>
            The DMCA allows us to restore the removed content if the party
            filing the original DMCA Notice does not file a court action against
            you within ten business days of receiving the copy of your Counter
            Notice.
          </p>
          <p>
            Please be aware that if you knowingly materially misrepresent that
            material or activity on the Website was removed or disabled by
            mistake or misidentification, you may be held liable for damages
            (including costs and attorneys’ fees) under Section 512(f) of the
            DMCA.
          </p>
          <p>
            If your account is flagged as a repeat offender it is our policy to
            disable the account.
          </p>
        </CMSParagraph>
      </Collapse>
    </div>
  );
};
