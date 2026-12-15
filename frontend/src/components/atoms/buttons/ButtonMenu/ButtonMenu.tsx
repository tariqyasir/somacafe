import clsx from 'classnames';
import cntl from 'cntl';

export type ButtonMenuProps = {
  className?: string;
  image?: string;
  onClick?: () => void;
};

const rootStyles = cntl`
  button-menu
`;

export const ButtonMenu = ({ className, image, onClick }: ButtonMenuProps) => {
  return (
    <div className={clsx(rootStyles, className)} onClick={onClick}>
      <img
        alt="Menu"
        src={image || '/assets/images/profile.jpg'}
        className="h-32 w-32 object-cover rounded-full"
      />
    </div>
  );
};
