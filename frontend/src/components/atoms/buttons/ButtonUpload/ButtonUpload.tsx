import classNames from 'classnames';
import cntl from 'cntl';

import IconPlus from '@/assets/icons/add-photo.svg';
import { toBase64 } from '@/utils/helpers/toBase64';

import { ButtonIcon } from '../ButtonIcon';

export type ButtonUploadProps = {
  className?: string;
  onChange: (base64: any) => void;
  id: string;
};

const rootStyles = cntl`
  button-upload
`;

export const ButtonUpload = ({
  className,
  onChange,
  id,
}: ButtonUploadProps) => {
  return (
    <label htmlFor={id} className={classNames(rootStyles, className)}>
      <ButtonIcon icon={<IconPlus />} />
      <input
        type="file"
        hidden
        id={id}
        accept="image/png, image/gif, image/jpeg"
        onChange={async (e) => {
          const base64Data = await toBase64(e?.currentTarget?.files?.[0]);
          onChange(base64Data);

          e.target.value = '';
        }}
      />
    </label>
  );
};
