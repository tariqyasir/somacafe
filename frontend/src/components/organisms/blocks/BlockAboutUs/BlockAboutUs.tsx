import clsx from 'classnames';
import cntl from 'cntl';

export type BlockAboutUsProps = {
  className?: string;
};

const rootStyles = cntl`
  block-about-us
  p-16
  text-justify
  space-y-[24px]
`;

export const BlockAboutUs = ({ className }: BlockAboutUsProps) => {
  return (
    <div className={clsx(rootStyles, className)}>
      <div>
        Founded by a dedicated group of individuals, Soma Cafe envisions a
        digital space that promotes uninhibited dialogue and embraces the rich
        tapestry of opinions without prejudice.
      </div>
      <div>
        At Soma Cafe, our primary objective is to provide an integrated chat and
        video platform that transcends the limitations imposed by conventional
        social media. We’re creating an environment that encourages intellectual
        discourse, unrestricted by the constraints of political ideologies or
        ever-shifting so-called societal norms. Our commitment extends beyond
        mere technological innovation: we are dedicated to creating a platform
        where every individual can engage in enriching conversations,
        irrespective of their beliefs or affiliations.
      </div>
      <div>
        We take pride in our community guidelines that uphold the principles of
        free speech and respectful interaction. Whether you’re expressing your
        thoughts through posts or live streaming, our platform ensures a safe
        and conducive space where individuals can thrive intellectually and even
        financially. We firmly believe that one’s political, social, or
        religious viewpoints should never hinder their ability to flourish in
        our community.
      </div>
      <div>
        At Soma Cafe, we’re not just a social media platform: we’re a haven for
        open expression, within the confines of the law. We don’t silence voices
        based on differing opinions; instead, we empower individuals to share
        their thoughts without fear of censorship or discrimination. Our
        platform enables you to livestream across multiple networks seamlessly,
        connecting your content to various social media platforms effortlessly.
      </div>
      <div>
        Join us at Soma Cafe, where your voice matters. Whether you’re posting
        or livestreaming your thoughts, here at Soma Cafe, the rules are simple,
        and the possibilities are endless.
      </div>
    </div>
  );
};
