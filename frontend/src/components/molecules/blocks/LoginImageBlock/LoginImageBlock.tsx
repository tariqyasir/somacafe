import classNames from 'classnames';
import cntl from 'cntl';

export type LoginImageBlockProps = {
  className?: string;
};

const rootStyles = cntl`
  login-image-block
`;

export const LoginImageBlock = ({ className }: LoginImageBlockProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <img
        src={'/assets/images/Group61.png'}
        alt="Streaming"
        className="rounded-[15px]"
      />
    </div>
  );
};
