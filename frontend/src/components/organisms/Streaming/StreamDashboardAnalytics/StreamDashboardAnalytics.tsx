import classNames from 'classnames';
import cntl from 'cntl';

export type StreamDashboardAnalyticsProps = {
  className?: string;
};

const rootStyles = cntl`
  stream-dashboard-analytics
  p-16
`;

export const StreamDashboardAnalytics = ({
  className,
}: StreamDashboardAnalyticsProps) => {
  return (
    <div className={classNames(rootStyles, className)}>
      <div className="flex  w-full justify-center">
        <div>hfgdhgfdhgfdhgfd</div>
        <div>hgfdhgf</div>
      </div>
    </div>
  );
};
