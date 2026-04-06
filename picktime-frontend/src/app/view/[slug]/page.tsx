import PollRefreshBtn from '@/app/view/[slug]/poll-refresh-btn';
import PollTable from '@/app/view/[slug]/poll-table';
import { pollEventService } from '@/service/poll-event.service';
import PollNotFound from '@/ui/error/poll-not-found';
import { formatterUtil } from '@/util/formatter.util';
import styles from './page.module.scss';

type ViewProps = {
  readonly params: Promise<{ readonly slug: string }>;
};

export default async function View({ params }: ViewProps) {
  const { slug } = await params;

  const pollEvent = await pollEventService.getPollEvent(slug);
  const isPollEventUpdated = pollEvent && !!pollEvent.updatedAt && pollEvent.updatedAt != pollEvent.createdAt;

  return (
    <div className="container">
      {pollEvent ? (
        <>
          <h1 className="title">
            <span className={styles.pollSpanTitle}>
              {pollEvent.title} <PollRefreshBtn />
            </span>
          </h1>
          <hr className="hrTitle" />
          {pollEvent.description && <h2 className="secondaryTitle">{pollEvent.description}</h2>}
          <div className="details my-4">
            <div>
              <span className="mr-2">Created At:</span>
              <span>{formatterUtil.formatDateTimeText(pollEvent.createdAt)}</span>
            </div>
            {isPollEventUpdated && (
              <div>
                <span className="mr-2">Updated At:</span>
                <span>{formatterUtil.formatDateTimeText(pollEvent.updatedAt)}</span>
              </div>
            )}
            {pollEvent.creatorName && (
              <div>
                <span className="mr-2">By:</span>
                <span>{pollEvent.creatorName}</span>
              </div>
            )}
          </div>
          <PollTable pollEvent={pollEvent} />
        </>
      ) : (
        <PollNotFound pollEventKey={slug} />
      )}
    </div>
  );
}
