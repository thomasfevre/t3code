import type { OrchestrationV2TurnItem } from "@t3tools/contracts";

export type ExternalNotificationItem = Extract<
  OrchestrationV2TurnItem,
  { type: "notification" }
> & {
  readonly source: { readonly kind: "external"; readonly agent: string };
};

export function isExternalNotification(
  item: OrchestrationV2TurnItem,
): item is ExternalNotificationItem {
  return item.type === "notification" && item.source.kind === "external";
}

/** The newest external notification the user has not answered yet. */
export function findOpenExternalNotification(
  turnItems: ReadonlyArray<OrchestrationV2TurnItem>,
): ExternalNotificationItem | null {
  for (let index = turnItems.length - 1; index >= 0; index -= 1) {
    const item = turnItems[index]!;
    if (isExternalNotification(item)) {
      return item.resolution === undefined ? item : null;
    }
  }
  return null;
}

/**
 * The note "Ask in chat" puts in the composer. The closing instruction keeps
 * the main agent from spending a turn on research for a side note.
 */
export function formatExternalNotificationForChat(item: ExternalNotificationItem): string {
  const tag = item.tag?.trim();
  const title = item.title?.trim();
  const headline = tag ? `${tag} · ${item.summary}` : item.summary;
  const lines = [
    "Here is a note offered by a side agent:",
    `> ${headline}`,
    ...(title ? [`> **${title}**`] : []),
    ...(item.body?.trim()
      ? item.body
          .trim()
          .split("\n")
          .map((line) => `> ${line}`)
      : []),
    "Answer straight away: do not think it over first, do not call any tool.",
  ];
  return lines.join("\n");
}
