import classNames from 'classnames';
import cntl from 'cntl';

export type WelcomeBlockProps = {
  className?: string;
};

const rootStyles = cntl`
  welcome-block
  bg-[#003D64] 
  rounded-xl 
  p-12  
  space-y-[12px]
  min-h-full
`;

export const WelcomeBlock = ({ className }: WelcomeBlockProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="text-2xl font-bold text-white dark:text-white">
        Welcome to SomaCafe Streaming Studio!
      </div>
      <div className="text-white dark:text-white">
        A revolutionary streaming platform that believes in nurturing creativity
        and empowering streamers like you. We are thrilled to announce that
        during our exclusive testing phase, all our premium streaming services
        will be available to you absolutely FREE!
      </div>
    </div>
  );
};
