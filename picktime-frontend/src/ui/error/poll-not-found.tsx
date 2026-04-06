import styles from './error.module.scss';

type PollNotFoundProps = {
  readonly pollEventKey: string;
};

export default function PollNotFound({ pollEventKey }: PollNotFoundProps) {
  return (
    <div className={styles.pollNotFound}>
      <h1 className="title">Poll not found</h1>
      <p>
        Sorry, we were unable to find the poll for the key : <br />
        <strong> {pollEventKey}</strong>
      </p>
    </div>
  );
}
