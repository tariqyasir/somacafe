import classNames from 'classnames';

export type HelpCenterHeaderProps = {
  className?: string;
};

export const HelpCenterHeader = ({ className }: HelpCenterHeaderProps) => {
  return (
    <div
      style={{ backgroundImage: 'url("/assets/images/helpcenter.jpg")' }}
      className={classNames(
        'relative bg-center bg-cover rounded-xl h-[300px] w-full before:absolute before:top-0 before:left-0 before:bg-black-50 before:w-full before:h-full text-primary text-2xl md:text-5xl flex items-center justify-center font-bold',
        className
      )}
    >
      <span className="relative">How can we help you?</span>
    </div>
  );
};
