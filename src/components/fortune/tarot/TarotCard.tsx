import type { CSSProperties } from "react";

import TarotArt, { tarotRankLabel, tarotSuitLabel, tarotIdentity } from "./TarotArt";
import type { DrawnTarotCard } from "./interpretation";

type TarotCardProps = {
  drawn: DrawnTarotCard;
  revealed: boolean;
  delay?: number;
};

export default function TarotCard({ drawn, revealed, delay = 0 }: TarotCardProps) {
  const { card, position, reversed } = drawn;
  const identity = tarotIdentity(card);

  return (
    <article className="fe-result" aria-label={`${position}: ${card.name}`}>
      <span className="fe-result__pos">{position}</span>

      <div className={`fe-card3d${revealed ? " is-flipped" : ""}`}>
        <div
          className="fe-card3d__inner"
          style={{ "--flip-delay": `${delay}ms` } as CSSProperties}
        >
          <div className="fe-card3d__face fe-card3d__face--front" aria-hidden="true" />

          <div className="fe-card3d__face fe-card3d__face--back">
            <div
              className="fe-tarot"
              data-suit={identity.isMajor ? "major" : identity.suit}
              style={reversed ? { transform: "rotate(180deg)" } : undefined}
            >
              <div className="fe-tarot__frame">
                <span className="fe-tarot__num" aria-hidden="true">
                  {tarotRankLabel(card)}
                </span>

                <TarotArt card={card} />

                <span className="fe-tarot__name">{card.name}</span>
                <span className="fe-tarot__suit">{tarotSuitLabel(card)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <h3 className="fe-result__name">{card.name}</h3>

      <p className="fe-result__text">{card.meaning}</p>

      {reversed && (
        <p className="fe-result__tag">کارت وارونه · انرژی درونی‌تر و دیرتر</p>
      )}
    </article>
  );
}
