import clsx from 'classnames';

import OBSIcon from '@/assets/icons/obs-streaming.svg';
import { Button } from '@/components/atoms/buttons/Button';

import { Modal } from '../../common/Modal';

export interface IOBSStreamingProps {
  className?: string;
  isOpen: boolean;
  streamId: string | null;
  handleClose: () => void;
}
const OBSHeader: React.FC = () => {
  return (
    <div className="flex gap-2 items-center p-3">
      <OBSIcon className="w-6" />
      <h1 className="font-bold">About</h1>
    </div>
  );
};
export const OBSStreaming: React.FC<IOBSStreamingProps> = ({
  className,
  isOpen,
  streamId,
  handleClose,
}) => {
  return (
    <Modal
      className={clsx(className)}
      isOpen={isOpen}
      onClose={handleClose}
      header={<OBSHeader />}
    >
      <div>
        <div>Credentials for OBS</div>
        <div className="flex">
          Path:{' '}
          <p className="text-primary underline font-bold">
            {process.env.NEXT_PUBLIC_STREAM_API_RTMP_URL}
          </p>
        </div>
      </div>
      <div className="p-6">
        <h1 className="font-bold">Stream Key:</h1>
        <p className="break-all">{streamId || ''}</p>
      </div>
      <Button
        className="!rounded-xl bg-transparent hover:!bg-transparent text-blackblack dark:text-white border !border-blackblack dark:!border-white"
        onClick={handleClose}
        category="tertiary"
      >
        Cancel
      </Button>
    </Modal>
  );
};
