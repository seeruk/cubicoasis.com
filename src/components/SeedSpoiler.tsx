import { useRef, useState } from 'react';
import { CopyButton } from './CopyButton';

interface Props {
  seed: string;
  triggerLabel?: string;
  triggerClass?: string;
}

export function SeedSpoiler({
  seed,
  triggerLabel = 'Show seed',
  triggerClass = 'btn btn-sm',
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [revealed, setRevealed] = useState(false);

  function openDialog() {
    setRevealed(false);
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
    setRevealed(false);
  }

  return (
    <>
      <button type="button" className={triggerClass} onClick={openDialog}>
        {triggerLabel}
      </button>

      <dialog
        ref={dialogRef}
        className="seed-dialog"
        aria-labelledby="seed-dialog-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDialog();
        }}
        onCancel={() => setRevealed(false)}
      >
        <div className="seed-dialog-inner">
          <div className="seed-dialog-head">
            <h3 id="seed-dialog-title" className="seed-dialog-title">
              {revealed ? 'World seed' : 'Show the world seed?'}
            </h3>
            <button
              type="button"
              className="seed-dialog-close"
              onClick={closeDialog}
              aria-label="Close"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          {!revealed ? (
            <>
              <p className="seed-dialog-copy">
                Just a heads up: if you peek at the seed, it's easy to spoil biomes, structures,
                and slime chunks. Are you sure you want to see it?
              </p>
              <div className="seed-dialog-actions">
                <button type="button" className="btn btn-sm" onClick={closeDialog}>
                  Never mind
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => setRevealed(true)}
                >
                  Yeah, show me
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="seed-dialog-copy">
                Here's the world seed. Copy it whenever you're ready.
              </p>
              <div className="seed-value-row">
                <code className="seed-value">{seed}</code>
                <CopyButton text={seed} label="Copy" />
              </div>
              <div className="seed-dialog-actions">
                <button type="button" className="btn btn-sm" onClick={closeDialog}>
                  Done
                </button>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
