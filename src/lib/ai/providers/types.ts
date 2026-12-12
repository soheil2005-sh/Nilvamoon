import type { DreamChatTurn } from "@/lib/dream-ai";

import type { ProviderConfig } from "../config";

/** ورودی مشترک همه‌ی آداپتورهای ارائه‌دهنده. */
export type AdapterInput = {
  config: ProviderConfig;
  systemContent: string;
  messages: readonly DreamChatTurn[];
  temperature: number;
  timeoutMs: number;
};
