import IconHome from '@/assets/icons/home.svg';
import IconSettings from '@/assets/icons/settings.svg';
import { Button } from '@/components/atoms/buttons/Button';
import { Collapse } from '@/components/atoms/common/Collapse';
import { Title } from '@/components/atoms/common/Title';
import { CMSParagraph } from '@/components/atoms/typography/CMSParagraph';
import paths from '@/utils/constants/paths.constants';

export type BlockPolicyProps = {
  className?: string;
};

export const BlockPolicy = ({ className }: BlockPolicyProps) => {
  return (
    <div className={className}>
      <Collapse title="SOMA CAFE Privacy Policy">
        <CMSParagraph>
          <div className="flex justify-between items-center">
            <Title icon={<IconSettings />}>Settings</Title>
            <Button
              isAuto
              category="primary"
              to={paths.home}
              iconBefore={<IconHome />}
            >
              Go Home
            </Button>
          </div>
          <p>
            SOMATEK CORPORATION CAFE, INC. (”Company” or “We”) respect your
            privacy and are committed to protecting it through our compliance
            with this policy.
          </p>
          <p>
            This policy describes the types of information we may collect from
            you or that you may provide when you visit the website soma.cafe and
            any other online properties of SOMATEK CORPORATION, INC (each a
            “Website”) and our practices for collecting, using, maintaining,
            protecting, and disclosing that information.
          </p>
          <p>This policy applies to information we collect:</p>
          <li className="indent-40">On the website.</li>
          <li className="indent-40">
            In email, text, and other electronic messages between you and this
            website.
          </li>
          <li className="indent-40">
            Through mobile and desktop applications you download from this
            website, which provide dedicated non-browser-based interaction
            between you and this website.
          </li>
          <li className="indent-40">
            When you interact with our advertising and applications on
            third-party websites and services, if those applications or
            advertising include links to this policy.
          </li>
          <p>It does not apply to information collected by:</p>
          <li className="indent-40">
            Us offline or through any other means, including on any other
            website operated by Company or any third party (including our
            affiliates and subsidiaries); or
          </li>
          <li className="indent-40">
            Any third party (including our affiliates and subsidiaries),
            including through any application or content (including advertising)
            that may link to or be accessible from the Website.
          </li>
          <li className="indent-40">
            Please read this policy carefully to understand our policies and
            practices regarding your information and how we will treat it. If
            you do not agree with our policies and practices, your choice is not
            to use our website. By accessing or using this website, you agree to
            this privacy policy. This policy may change from time to time (see
            Changes to our Privacy Policy, below). Your continued use of this
            Website after we make changes is deemed to be acceptance of those
            changes, so please check the policy periodically for updates.
          </li>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Persons Under the Age of 18">
        <CMSParagraph>
          <p>
            Our website is not intended for any person under 18 years of age. No
            one under age 18 may provide any information to or on the Website.
            We do not knowingly collect personal information from individuals
            under 18. If you are under 18, do not use or provide any information
            on this website, register on the website, make any purchases through
            the website, use any of the interactive or public comment features
            of this website, or provide any information about yourself to us,
            including your name, address, telephone number, email address, or
            any screen name or user name you may use. If we learn we have
            collected or received personal information from anyone under 18
            without verification of parental consent, we will delete that
            information and any associated accounts. If you believe we might
            have any information from or about anyone under 18, please contact
            us at privacy@soma.cafe.
          </p>
          <p>
            California residents under 16 years of age may have additional
            rights regarding the collection and sale of their personal
            information. Please see Your California Privacy Rights (below) for
            more information.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Information We Collect About You and How We Collect It">
        <CMSParagraph>
          <p>
            We collect several types of information from and about users of our
            website, including information:
          </p>
          <li className="indent-40">
            By which you may be personally identified, such as an e-mail address
            (”personal information”);
          </li>
          <li className="indent-40">
            That is about you but individually does not identify you, such as
            the content of your user profile; and/or
          </li>
          <li className="indent-40">
            About your internet connection, the equipment you use to access our
            website, and usage details.
          </li>
          <p>We collect this information:</p>
          <li className="indent-40">
            Directly from you when you provide it to us.
          </li>
          <li className="indent-40">
            Automatically as you navigate through the site. Information
            collected automatically may include usage details and IP addresses.
          </li>
          <li className="indent-40">
            From third parties, for example, our business partners.
          </li>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Information You Provide to Us">
        <CMSParagraph>
          <p>
            The information we collect on or through our website may include:
          </p>
          <li className="indent-40">
            Information that you provide by filling in forms on our website.
            This includes information provided at the time of registering to use
            our website, subscribing to our service, posting material, or
            requesting further services. We may also ask you for information
            when you report a problem with our website.
          </li>
          <li className="indent-40">
            Records and copies of your correspondence (including email
            addresses) if you contact us.
          </li>
          <li className="indent-40">
            Details of transactions you carry out through our website and of the
            fulfillment of your orders. You may be required to provide financial
            information before placing an order through our website.
          </li>
          <p>
            You also may provide information to be published or displayed
            (hereinafter, “posted”) on public areas of the website or
            transmitted to other users of the website or third parties
            (collectively, “User Contributions”). The overwhelming majority of
            User Contributions are public and may be seen by any person who
            navigates to them. Your User Contributions are posted on and
            transmitted to others at your own risk. Although you may set certain
            privacy settings for such information by logging into your account
            profile, please be aware that no security measures are perfect or
            impenetrable. Additionally, we cannot control the actions of other
            users of the Website with whom you may choose to share your User
            Contributions. Therefore, we cannot and do not guarantee that your
            User Contributions will not be viewed by unauthorized persons.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Information We Collect Through Automatic Data Collection">
        <CMSParagraph>
          <p>
            As you navigate through and interact with our website, we may use
            automatic data collection technologies to collect certain
            information about your equipment, browsing actions, and patterns,
            including:
          </p>
          <li className="indent-40">
            Details of your visits to our website, including traffic data, logs,
            and other communication data and the resources that you access and
            use on the Website.
          </li>
          <li className="indent-40">
            Information about your computer and internet connection, including
            your IP address, operating system, and browser type.
          </li>
          <p>
            The information we collect automatically may be only statistical
            data and may not include personal information. It helps us to
            improve our website and to deliver a better and more personalized
            service, including by enabling us to:
          </p>
          <li className="indent-40">
            Estimate our audience size and usage patterns.
          </li>
          <li className="indent-40">
            Store information about your preferences, allowing us to customize
            our website according to your individual interests.
          </li>
          <li className="indent-40">Speed up your searches.</li>
          <li className="indent-40">
            Recognize you when you return to our website.
          </li>
          <p>
            The technologies we use for this automatic data collection may
            include:
          </p>
          <li className="indent-40">
            Cookies (or browser cookies). A cookie is a small file placed on the
            hard drive of your computer. You may refuse to accept browser
            cookies by activating the appropriate setting on your browser.
            However, if you select this setting, you may be unable to access
            certain parts of our website. Unless you have adjusted your browser
            setting so that it will refuse cookies, our system will issue
            cookies when you direct your browser to our website.
          </li>
          <li className="indent-40">
            We do not collect personal information automatically, but we may tie
            this information to personal information about you that we collect
            from other sources, or you provide to us.
          </li>
        </CMSParagraph>
      </Collapse>
      <Collapse title="How We Use Your Information">
        <CMSParagraph>
          <p>
            We use information that we collect about you or that you provide to
            us, including any personal information:
          </p>
          <li className="indent-40">
            To present our website and its contents to you.
          </li>
          <li className="indent-40">
            To provide you with information about our products or services.
          </li>
          <li className="indent-40">
            To fulfill any other purpose for which you provide it.
          </li>
          <li className="indent-40">
            To provide you with notices about your account, including expiration
            and renewal notices.
          </li>
          <li className="indent-40">
            To carry out our obligations and enforce our rights arising from any
            contracts entered between you and us, including for billing and
            collection.
          </li>
          <li className="indent-40">
            To notify you about changes to our website or any products or
            services we offer or provide through it.
          </li>
          <li className="indent-40">
            To allow you to participate in interactive features on our website.
          </li>
          <li className="indent-40">
            In any other way we may describe when you provide the information.
          </li>
          <li className="indent-40">
            For any other purpose with your consent.
          </li>
          <p>
            We may also use your information to contact you about our own and
            third-parties&apos; goods and services that may be of interest to
            you.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Disclosure of Your Information">
        <CMSParagraph>
          <p>
            We may disclose aggregated information about our users, and
            information that does not identify any individual, without
            restriction.
          </p>
          <p>
            It is the policy of the Company to not provide any user data to any
            person unless compelled by a court order issued by a U.S. court,
            except in cases of life-threatening emergency. The Company reserves
            the right to change or deviate from this policy at any time, in its
            sole and absolute discretion, with or without notice to you.
          </p>
          <p>
            We may disclose personal information that we collect, or you provide
            as described in this privacy policy:
          </p>
          <li className="indent-40">To our subsidiaries and affiliates.</li>
          <li className="indent-40">
            To contractors, service providers, and other third parties we use to
            support our business and who are bound by contractual obligations to
            keep personal information confidential and use it only for the
            purposes for which we disclose it to them.
          </li>
          <li className="indent-40">
            To a buyer or other successor in the event of a merger, divestiture,
            restructuring, reorganization, dissolution, or other sale or
            transfer of some or all of SOMATEK CORPORATION, INC&apos;s assets,
            whether as a going concern or as part of bankruptcy, liquidation, or
            similar proceeding, in which personal information held by SOMA CAFE
            INC. about our Website users is among the assets transferred.
          </li>
          <li className="indent-40">
            To fulfill the purpose for which you provide it.
          </li>
          <li className="indent-40">
            For any other purpose disclosed by us when you provide the
            information.
          </li>
          <li className="indent-40">With your consent.</li>
          <p>We may also disclose your personal information:</p>
          <li className="indent-40">
            To comply with any court order, law, or legal process, including to
            respond to any government or regulatory request.
          </li>
          <li className="indent-40">
            To enforce or apply our terms of use and sale and other agreements,
            including for billing and collection purposes.
          </li>
          <li className="indent-40">
            If we believe disclosure is necessary or appropriate to protect the
            rights, property, or safety of SOMATEK CORPORATION, INC, our
            employees, our customers, or any other person.
          </li>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Accessing, Correcting and Deleting Your Information">
        <CMSParagraph>
          <p>
            You can review and change your personal information by logging into
            the Website and visiting your account profile page.
          </p>
          <p>
            You may also send us an email at support@soma.cafe to request access
            to, correct or delete any personal information that you have
            provided to us. We cannot delete your personal information except by
            also deleting your user account. We may not accommodate a request to
            change information if we believe the change would violate any law or
            legal requirement or cause the information to be incorrect.
          </p>
          <p>
            If you delete your User Contributions from the Website, copies of
            your User Contributions may remain viewable in cached and archived
            pages or might have been copied or stored by other Website users.
            Proper access and use of information provided on the Website,
            including User Contributions, is governed by our Terms of Use.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Data Security">
        <CMSParagraph>
          <p>
            We have implemented measures designed to secure your personal
            information from accidental loss and from unauthorized access, use,
            alteration, and disclosure. All information you provide to us is
            stored on our secure servers behind firewalls. Any payment
            transactions will be encrypted using SSL.
          </p>
          <p>
            The safety and security of your information also depends on you.
            Most information on the Website is public. Where we have given you
            (or where you have chosen) a password for access to certain parts of
            our website, you are responsible for keeping this password
            confidential. We ask you not to share your password with anyone. We
            urge you to be careful about giving out information in public areas
            of the Website like message boards. The information you share in
            public areas may be viewed by any user of the Website, whether that
            user is registered on the site or not.
          </p>
          <p>
            Unfortunately, the transmission of information via the internet is
            not completely secure. Although we do our best to protect your
            personal information, we cannot guarantee the security of your
            personal information transmitted to our website. Any transmission of
            personal information is at your own risk. We are not responsible for
            circumvention of any privacy settings or security measures contained
            on the Website.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Changes to Our Privacy Policy">
        <CMSParagraph>
          <p>
            It is our policy to post any changes we make to our privacy policy
            on this page with a notice that the privacy policy has been updated
            on the Website home page. If we make material changes to how we
            treat our users&apos; personal information, we will notify you
            through a notice on the Website home page. The date the privacy
            policy was last revised is identified at the top of the page. You
            are responsible for ensuring we have an up-to-date active and
            deliverable email address for you, and for periodically visiting our
            website and this privacy policy to check for any changes.
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Your California Privacy Rights">
        <CMSParagraph>
          <p>
            If you are a California resident, California law may provide you
            with additional rights regarding our use of your personal
            information. To learn more about your California privacy rights,
            visit our CCPA Privacy Notice at soma.cafe.
          </p>
          <p>
            California&apos;s &quot;Shine the Light&quot; law (Civil Code
            Section § 1798.83) permits users of our Website that are California
            residents to request certain information regarding our disclosure of
            personal information to third parties for their direct marketing
            purposes. To make such a request, please send us an e-mail to
            support@soma.cafe
          </p>
        </CMSParagraph>
      </Collapse>
      <Collapse title="Contact Information">
        <CMSParagraph>
          <p>
            To ask questions or comment about this privacy policy and our
            privacy practices, contact us at:
          </p>
          <p>support@soma.cafe</p>
        </CMSParagraph>
      </Collapse>
    </div>
  );
};
