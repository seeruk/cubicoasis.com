import { useEffect, useState } from 'react';

interface Props {
  address: string;
}

interface StatusState {
  online: boolean;
  playersOnline: number;
  playersMax: number;
}

export function ServerStatus({ address }: Props) {
  const [status, setStatus] = useState<StatusState | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(
          `https://api.mcstatus.io/v2/status/java/${encodeURIComponent(address)}`,
          { signal: controller.signal },
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          online?: boolean;
          players?: { online?: number; max?: number };
        };
        setStatus({
          online: Boolean(data.online),
          playersOnline: data.players?.online ?? 0,
          playersMax: data.players?.max ?? 0,
        });
      } catch {
        // Silently skip if the status check fails or is cancelled
      }
    }

    void load();
    return () => controller.abort();
  }, [address]);

  if (!status) {
    return (
      <span className="server-status is-loading" aria-live="polite">
        <span className="status-dot" aria-hidden="true" />
        <span>Checking server status…</span>
      </span>
    );
  }

  return (
    <span className={`server-status ${status.online ? 'is-online' : 'is-offline'}`} aria-live="polite">
      <span className="status-dot" aria-hidden="true" />
      {status.online ? (
        <span>
          {status.playersOnline === 0
            ? 'Online, nobody on right now'
            : `${status.playersOnline} player${status.playersOnline === 1 ? '' : 's'} online`}
        </span>
      ) : (
        <span>Offline</span>
      )}
    </span>
  );
}
