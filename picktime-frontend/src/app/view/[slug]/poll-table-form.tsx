'use client';

import { PollEventModel } from '@/model/poll-event/poll-event.model';
import { pollUserChoiceService } from '@/service/poll-user-choice.service';
import { userService } from '@/service/user.service';
import { pollChoiceStore } from '@/store/poll-choice.store';
import PollChoiceButton from '@/ui/poll/poll-choice-button';
import { Check } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { useSnapshot } from 'valtio';

type PollTableFormProps = {
  readonly pollEvent: PollEventModel;
};

export default function PollTableForm({ pollEvent }: PollTableFormProps) {
  const [isMounted, setIsMounted] = useState(false);
  const pollChoiceSnap = useSnapshot(pollChoiceStore);
  const router = useRouter();
  const [isRefreshPending, startRefreshTransition] = useTransition();

  useEffect(() => {
    async function initData() {
      // Init the store with the pollEvent
      const currentUserId = await userService.getUserIdForPollEvent(pollEvent.key);
      if (currentUserId) {
        const currentPollUser = pollEvent.users.find((pollUser) => pollUser.id === currentUserId);
        if (currentPollUser) {
          pollChoiceStore.init(currentPollUser);
        }
      }
      setIsMounted(true);
    }
    initData();
  }, [pollEvent]);

  const canSave = useMemo(() => {
    return isMounted && !isRefreshPending && !!pollChoiceSnap.username;
  }, [isMounted, isRefreshPending, pollChoiceSnap.username]);

  async function saveChoices() {
    const saveResponse = await pollUserChoiceService.savePollUserChoices(
      pollEvent.key,
      pollChoiceSnap.choicesToSaveModel()
    );
    userService.setUserIdForPollEvent(pollEvent.key, saveResponse.userId);

    startRefreshTransition(() => {
      router.refresh();
    });
  }

  return (
    <tr>
      <td>
        <div>
          <div>
            <input
              id="username"
              name="username"
              className="input"
              type="text"
              placeholder="Username"
              maxLength={50}
              value={pollChoiceSnap.username}
              onChange={(e) => pollChoiceStore.setUsername(e.target.value)}
            />
          </div>
          <div className="mt-2 is-flex px-5">
            <div className="is-flex-grow-1"></div>
            <div>
              {isMounted && (
                <button
                  type="button"
                  className={`button is-success pl-3 ${isRefreshPending ? 'is-loading' : ''}`}
                  disabled={!canSave}
                  onClick={() => saveChoices()}
                >
                  <Check className="mr-2" />
                  Save
                </button>
              )}
            </div>
          </div>
        </div>
      </td>
      {pollEvent.pollDates.map((d) => (
        <td key={d.id}>
          <PollChoiceButton
            choice={pollChoiceSnap.getPollChoice(d.id)}
            onSelectChoice={(c) => pollChoiceStore.setPollChoice(d.id, c)}
          />
        </td>
      ))}
    </tr>
  );
}
