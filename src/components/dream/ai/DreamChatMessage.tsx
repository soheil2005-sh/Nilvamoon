"use client";

type DreamChatMessageProps = {
  role: "user" | "assistant";
  content: string;
  index: number;
};

/** یک پیام گفت‌وگو. پیام کاربر و همراه هوشمند دو رفتار بصری جدا دارند. */
export default function DreamChatMessage({
  role,
  content,
  index,
}: DreamChatMessageProps) {
  const isUser = role === "user";

  return (
    <article
      className={`nv-dc-msg ${isUser ? "nv-dc-msg--user" : "nv-dc-msg--ai"}`}
      style={{ animationDelay: `${Math.min(index, 6) * 40}ms` }}
    >
      {!isUser && (
        <span className="nv-dc-msg__avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M20.3 14.6A8.4 8.4 0 0 1 9.4 3.7 8.5 8.5 0 1 0 20.3 14.6Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="m16.5 4 .6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6Z"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}

      <div className="nv-dc-msg__body">
        <p className="nv-dc-msg__meta">
          {isUser ? "تو" : "نیلوا‌مون"}
        </p>
        <div className="nv-dc-msg__bubble">
          <p className="nv-dc-msg__text">{content}</p>
        </div>
      </div>
    </article>
  );
}
