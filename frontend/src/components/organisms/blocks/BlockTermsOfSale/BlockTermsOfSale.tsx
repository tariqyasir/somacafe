import { Collapse } from '@/components/atoms/common/Collapse';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import { BlockPaymentMethods } from '@/components/molecules/blocks/BlockPaymentMethods/BlockPaymentMethods';

export type BlockTermsOfSaleProps = {
  className?: string;
};

export const BlockTermsOfSale = ({ className }: BlockTermsOfSaleProps) => {
  return (
    <div className={className}>
      <Collapse title="Introduction">
        <CMSParagraph>
          <p>
            Certain products, services, and content may from time to time be
            made available to you (“you” or “User”) by Somatek Corporation, Inc.
            or their affiliates (referred to herein as “us”, “we”, or “Somatek”)
            in connection with the website available at https://soma.cafe,
            Somatek’s network of websites and software applications, or other
            products or services offered by Somatek (the “Soma.Cafe Service”).
            By purchasing products, services, or content, including any
            purchases made as a gift to another user, through the Soma.Cafe
            Service that link to these Terms of Sale (“Ancillary Products and
            Services”), you signify that you have read, understand, and agree to
            be bound by the Terms of Sale in effect at the time of purchase
            (“Terms of Sale”). Your purchases of Ancillary Products and Services
            and your use of the Soma.Cafe Services are also governed by
            Soma.Cafe’s Terms of Service (“Terms of Service”), into which these
            Terms of Sale are incorporated by reference. For the avoidance of
            doubt, Section 15 (Disputes) of the Terms of Service, including its
            sub-sections for Indemnification, Disclaimers; No Warranties,
            Limitation of Liability, Applicable Law and Venue, and Claims, and
            Section 16 (Miscellaneous) also apply to your purchases of Ancillary
            Products and Services and your use of those purchases on the
            Soma.Cafe Service.
          </p>
          <p>
            PLEASE READ THESE TERMS OF SALE AND THE TERMS OF SERVICE CAREFULLY
            AS THEY CONTAIN IMPORTANT INFORMATION REGARDING YOUR LEGAL RIGHTS,
            REMEDIES, AND OBLIGATIONS. THESE INCLUDE VARIOUS LIMITATIONS AND
            EXCLUSIONS, AND A DISPUTE RESOLUTION CLAUSE THAT GOVERNS HOW
            DISPUTES WILL BE RESOLVED.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Modifications of these Terms of Sale">
        <CMSParagraph>
          <p>
            Somatek Corporation, Inc. may amend any of the terms of these Terms
            of Sale by posting the amended terms and updating the “Last Updated”
            date above. Please check these Terms of Sale periodically for those
            changes. Any modified terms will apply to any purchase or renewal of
            Subscription Services (as defined below) made after such changes are
            posted on the Soma.Cafe Service. Therefore, you should review these
            Terms of Sale prior to each purchase so you will understand the
            terms applicable to such transaction. If you do not agree to these
            Terms of Sale, do not make any purchases on the Soma.Cafe Service.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Transaction currency">
        <CMSParagraph>
          <p>US Dollar ONLY-</p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Purchase Qualifications; Account Security">
        <CMSParagraph>
          <p>
            To make a purchase on the Soma.Cafe Service, you must be a
            registered Soma.Cafe Service user and comply with these Terms of
            Sale and the Terms of Service. You acknowledge that you are
            responsible for maintaining the security of, and restricting access
            to your account and password, and you agree to accept responsibility
            for all purchases and other activities that occur under your
            account. Soma.Cafe sells its Ancillary Products and Services only to
            those users who can legally make purchases with a credit card and is
            over the age of 18 years of age at the time of using the service.
            Somatek Corporation, Inc. reserves the right to refuse or cancel
            orders or terminate accounts at any time in its sole discretion.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Subscription Services Terms">
        <CMSParagraph>
          <p>
            Somatek Corporation, Inc. may offer certain Ancillary Products and
            Services in connection with the Soma.Cafe Service on a subscription
            basis with recurring payments (“Subscription Services”) as disclosed
            to you when you subscribe to any Subscription Services. Subscription
            Services may renew automatically, and you agree that we are
            authorized to charge you for payment on a recurring basis prior to
            each renewal. You agree that your Subscription Service will renew
            continuously for the agreed subscription time period until you
            cancel it.
          </p>
          <p>
            Somatek Corporation, Inc. reserves the right to discontinue or
            modify any subscription fee payment option. If we discontinue or
            modify a subscription payment option, we will provide notice of such
            discontinuance or modification by email or through the Soma.Cafe
            Service in advance of the next billing date. If you are signing up
            under any promotional subscription fee, some additional restrictions
            may apply. These restrictions, if any, will be provided to you
            before you sign up for the applicable Subscription Service that is
            subject to the promotion.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Subscription Services - Automatic Payments">
        <CMSParagraph>
          <p>
            If you choose a Subscription Service (including any pre-paid
            subscription option, gift subscription, or channel subscription that
            reverts to a monthly payment plan at the expiration of the pre-paid
            period), you hereby grant Somatek Corporation, Inc. permission to
            automatically charge the subscription fee to your chosen payment
            method at the beginning of each applicable payment period until you
            cancel the Subscription Service. Your access, or the gift
            recipient’s access, to the Subscription Services will not be
            established until Somatek Corporation, Inc. has verified that the
            credit card or other payment information you provide Somatek
            Corporation, Inc. for payment is accurate and that your payment
            method account is in good standing.
          </p>
          <p>
            You further agree that Somatek Corporation, Inc. may charge any
            other applicable fees for the Soma.Cafe Service or Ancillary
            Products and Services, if disclosed to you in connection with your
            purchase, to your payment method, including any early termination
            fee.
          </p>
          <p>
            You are required to keep your billing information current, complete,
            and accurate (for example, if you move, be sure to update your
            billing address, and if you get a new credit/debit card, make sure
            you update the card number and/or expiration date) and notify
            Somatek Corporation, Inc. if your selected payment method is
            canceled (e.g., for loss or theft).
          </p>
          <p>
            To the extent permitted by applicable law, Somatek Corporation, Inc.
            reserves the right to suspend or cancel your access to any
            Subscription Service that is a part of the Soma.Cafe Service without
            notice (or after providing reasonable notice where required by
            applicable law), upon rejection of any due charges or if your
            payment method (or its agent or affiliate) causes the return of
            payments previously made to Somatek Corporation, Inc. when you are
            liable for the charges. Any other requirements that may apply to our
            right to cancel your Subscription Service for your default in
            payment under applicable law shall remain unaffected by the
            foregoing sentences.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Cancellation of Subscription Services">
        <CMSParagraph>
          <p>
            You may cancel your Subscription Service at any time by selecting
            the “Do Not Renew” option under your subscription settings in the
            relevant Soma.Cafe Service, or by utilizing any other cancellation
            method that may be available to you under applicable law. Somatek
            Corporation, Inc. may cancel your Subscription Service by giving you
            notice by email or through the Soma.Cafe Services.
          </p>
          <p>
            Either party’s cancellation under the prior paragraph is effective
            at the end of the current payment period and your Subscription
            Services will continue until the end of the current payment period.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Delivery/Shipment">
        <CMSParagraph>
          <p>
            All deliveries are for electronic, intangible, services. There is no
            shipping of physical goods.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Soma Shouts">
        <CMSParagraph>
          <p>
            The Ancillary Products and Services that Somatek Corporation, Inc.
            may offer, on a promotional basis or for purchase, may include Soma
            Shouts.
          </p>
          <p>
            Soma.Cafe users can send you one-time messages or animated images
            along with a monetary donation to your channel. These donations can
            be sent during livestreams or directly to your profile or individual
            posts on Soma.Cafe. Somatek Corporation, Inc. will take a 40% fee on
            all Soma Shouts. Use of the Soma Shout functionality is predicated
            on adherence to the Soma.Cafe Terms of Service and Community
            Guidelines. Violators of the Terms of Service and Community
            Guidelines may have their Soma.Cafe accounts terminated and their
            Soma Shouts held by the Company and/or by law enforcement.
          </p>
          <p>
            Somatek Corporation, Inc. has the exclusive right to offer, promote
            and make available your User Content, in which such User Content has
            not been bundled with any third-party content, to end users and
            viewers of the Soma.Cafe Service on a subscription, pay-per-view or
            similar fee (“Channel Subscription Services”). We may offer your
            User Content through such Channel Subscription Services at such
            rates, and subject to terms that are appropriate for the local
            market; as determined by us in our sole discretion. Somatek
            Corporation, Inc. has the exclusive right to collect the revenues
            from viewers and end users who have purchased Channel Subscription
            Services.
          </p>
          <p>
            The Net Subscription Revenues for the Channel Subscription Services
            will be split 50% to you and 50% to us.
          </p>
          <p>
            “Net Subscription Revenues” means the total revenues actually
            received by us from viewers and end users who have purchased Channel
            Subscription Services, less any: (a) billing and payments costs and
            all costs associated with transactions, which may include monthly
            and per-transaction processing charges, and merchant bank fees; (b)
            actual tax amounts related to the generation of such gross revenues
            to be paid to local, state, and federal entities, including sales
            taxes; and (c) returns, refunds, chargebacks, discounts, and
            credits.
          </p>
          <p>
            From time to time, we may run general special programs that may
            provide you with the opportunity to earn additional or alternative
            fees (“Special Program Fees”). For the avoidance of doubt (and
            notwithstanding any time period described in this section), we
            reserve the right to discontinue or modify all or part of any
            special program at any time. Your participation in any special
            program will be subject to your agreement to any terms, rules or
            policies that we may require you to agree to in order to participate
            in such special program. If there is a conflict between this
            Agreement and the terms, rules, or policies for any special program,
            the latter terms, rules or policies will take precedence with
            respect to your participation in such special program. Payouts
            related to any prizes from Somatek Corporation, Inc. operated, or
            owned tournaments, are governed by the rules associated with that
            particular tournament; those are not considered Special Programs.
          </p>
          <p>
            Somatek Corporation, Inc. has the exclusive right to sell and/or
            display advertisements of any nature (“Advertisements”) in
            connection with your User Content on the Soma.Cafe Service.
          </p>
          <p>
            “Net Advertisement Revenues” means any and all revenues actually
            received by Somatek Corporation, Inc. for the display or broadcast
            of any Advertisements in connection with your User Content, less any
            chargebacks, refunds, ad serving costs, and sales commissions.
          </p>
          <p>
            Somatek Corporation, Inc. will pay you at certain rates for the
            display and broadcast of such Advertisements throughout the
            Soma.Cafe Video Player and Service, depending upon the territory in
            which the end user views such Advertisement. These rates will be
            either at a fixed CPM basis on delivered impressions or a percentage
            of applicable Net Advertisement Revenues, and are available in your
            User Account. These rates are made part of this Agreement, and may
            change from time to time in Somatek Corporation Inc.’s sole
            discretion with any rate changes applying to Advertisements run
            after such change.
          </p>
          <p>
            From time to time, Soma.Cafe may also offer incentives (such as
            multipliers) that increase your CPM or percentage rates. Additional
            legal terms may apply to those incentive programs. Regardless of any
            incentive or (if permitted) combination of incentives, Soma.Cafe’s
            payments to you for Advertisements will not exceed 75% of applicable
            Net Advertisement Revenues.
          </p>
          <p>
            Soma.Cafe may also offer tools that you may use to estimate or
            project your Advertisement-based revenue. While we try to make these
            tools as accurate as possible, they are for informational purposes
            only and do not affect your actual revenue calculation.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Refund Policy">
        <CMSParagraph>
          <p>
            When you make a purchase on or receive a gift through the Soma.Cafe
            Service, including in third-party Extensions, you have immediate
            access to, and use of, the Ancillary Products and Services you have
            purchased. Accordingly, except as detailed in these Terms of Sale,
            to the extent permitted by applicable law, cancellations are not
            permitted after a purchase, and we do not offer any refunds or
            credits, including, without limitation, fees for Subscription
            Services. Somatek Corporation, Inc. reserves the right to modify
            this refund policy as set forth below at any time.
          </p>
          <p>
            Unless otherwise specified in these Terms of Sale or required under
            the applicable law in your jurisdiction, Soma Shouts, and other
            digital goods are not returnable after purchase, included those
            purchased in third-party Extensions.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Payment Methods and Terms">
        <CMSParagraph>
          <p>
            We accept payment through major credit cards, certain debit cards,
            and/or such other payment methods we may make available to you from
            time-to-time through our site (“Payment Methods”). You are subject
            to all terms and conditions of the Payment Method you choose. By
            submitting an order through the Soma.Cafe Service, you represent and
            warrant that you are authorized to use the designated Payment Method
            and authorize Somatek Corporation, Inc., or its designated payment
            processor, to charge the Payment Method you specify for the purchase
            amount, including all taxes and fees. All payments are to be made in
            United States Dollars.
          </p>
          <p>
            PLEASE NOTE: Our payment processing partners may request that you
            provide certain personal data (e.g., a valid government-issued ID,
            your legal name, address, and date of birth) for the purpose of
            making payment through its financial institutions and complying with
            applicable international, national, federal, state, and local laws
            and regulations. They may also communicate directly with you
            regarding any issues with a payment.
          </p>
          <p>
            If a purchase has been declined online due to issues with your
            Payment Method, we may suspend or cancel your order automatically.
            You are responsible for resolving any problem we encounter in order
            to proceed with your purchase. If the transaction is not accepted
            online, please contact customer support via our Customer Support
            area.
          </p>
          <p>
            Somatek Corporation, Inc. may impose an additional transaction fee
            based on transactions associated with the Soma.Cafe Service,
            including a transaction fee applied to purchases from third parties.
            Such transaction fee will be disclosed to you prior to your
            consummation of the relevant transaction.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Regional Pricing">
        <CMSParagraph>
          <p>
            Somatek Corporation, Inc. may implement regional pricing programs in
            order to help all viewers support their favorite creators. Somatek
            Corporation, Inc. may determine your eligibility for regional
            pricing using information such as your IP address, payment method
            location, self-reported residence, and indicators of fraudulent
            activity (such as unusual transaction volume). You agree that you
            will not misrepresent your place of residence (for example, by using
            a VPN) to fraudulently qualify for these pricing programs.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Third-Party Terms">
        <CMSParagraph>
          <p>
            Your purchase and enjoyment of Ancillary Products and Services may
            be subject to additional third-party legal terms.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Delivery">
        <CMSParagraph>
          <p>
            With respect to Ancillary Products and Services you purchase in
            connection with the Soma.Cafe Service, to the extent permitted by
            applicable law, you acknowledge and agree that upon making such
            Ancillary Products and Services available to you (or to their
            intended authorized recipients), Somatek Corporation,, Inc. will
            have fully satisfied its obligation to deliver or otherwise provide
            such products, services, or content, regardless of any failure or
            inability to use such products, services, or content.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Service Descriptions, Availability, and Errors">
        <CMSParagraph>
          <p>
            Somatek Corporation, Inc. and its suppliers and licensors
            continually upgrade and revise the Soma.Cafe Service to provide you
            with new Ancillary Products and Services. To the extent permitted by
            applicable law, Somatek Corporation, Inc. may revise, discontinue,
            or modify Ancillary Products and Services at any time without prior
            notice to you. Somatek Corporation, Inc. shall have no liability of
            any kind if an Ancillary Product or Service that has been ordered is
            unavailable. If necessary, Somatek Corporation, Inc. reserves the
            right to cancel an order or substitute an Ancillary Product or
            Service of equal or greater value when a product, service, or
            content is unavailable.
          </p>
          <p>
            We attempt to be as accurate as possible and eliminate errors on the
            Soma.Cafe Service; however, we do not warrant that any Ancillary
            Products and Services or description, photograph, pricing, or other
            information of a product, service, or content is accurate, complete,
            reliable, current, or error-free. In the event of an error, whether
            on the Soma.Cafe Service, in an order confirmation, in processing an
            order, delivering an Ancillary Product or Service, or otherwise, we
            reserve the right to correct such error and revise your order
            accordingly if necessary (including charging the correct price) or
            to cancel the order and refund any amount charged. In addition, we
            may, in lieu of a refund as provided in this paragraph, opt to
            provide you with a service credit, with a value equal to the amount
            charged to your payment method. Somatek Corporation, Inc. reserves
            the right to determine and modify from time to time the exact nature
            of any such service credit, including conversion into one or more
            different types of Ancillary Products and Services credits. Your
            sole remedy in the event of an error is to cancel your order and
            obtain a refund or credit as set forth above.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Taxes">
        <CMSParagraph>
          <p>
            You are responsible for any applicable federal, state, or local
            sales or use taxes or similar taxes or fees payable in connection
            with your purchase of any products, services, or content for
            yourself or as a gift. As the purchaser of a subscription or digital
            good for another party as a gift, taxes, or other fees on that
            transaction will be calculated based on your state of residence in
            the USA. If you do not pay such sales or other tax or fee on a
            transaction, you will be responsible for such taxes or fees in the
            event that they are later determined to be payable on such sale, and
            Somatek Corporation, Inc. reserves the right to collect such taxes
            or other fees from you at any time.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Display of bankcard and non-bankcard symbols">
        <CMSParagraph>
          <p>
            Display of bankcard and non-bankcard symbols will only be during the
            payment Entry part of the checkout flow or on the billing pages.
          </p>
          <BlockPaymentMethods className="my-[16px]" />
        </CMSParagraph>
      </Collapse>
      <Collapse title="Miscellaneous">
        <CMSParagraph>
          <p>
            Somatek Corporation, Inc. is the seller of record of Ancillary
            Products and Services unless otherwise disclosed in connection with
            a particular Ancillary Product or Service.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Questions">
        <CMSParagraph>
          <p>
            Please visit our Customer Service Area for more information. Somatek
            Corporation,, Inc. is a company registered in the U.S. State of
            Nevada.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Customer Service Contact">
        <CMSParagraph>
          <p>
            All customer service requests should be directed to
            support@soma.cafe
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Address">
        <CMSParagraph>
          <p>401 Ryland Street, Suite 200-A, Reno,, NV 89502</p>
        </CMSParagraph>
      </Collapse>
    </div>
  );
};
