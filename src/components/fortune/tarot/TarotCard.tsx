import type { CSSProperties } from "react";
import Image from "next/image";

import {
  tarotImageAlt,
  tarotImageSrc,
} from "@/data/fortunes/tarot-images";
import { tarotIdentity } from "./TarotArt";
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
              <Image
                src={tarotImageSrc(card)}
                alt={tarotImageAlt(card)}
                fill
                sizes="(max-width: 560px) 34vw, (max-width: 900px) 180px, 200px"
                className="fe-tarot__image"
              />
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
