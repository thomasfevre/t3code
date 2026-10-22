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
    if (isExternalNotification(item) && item.resolution === undefined) {
      return item;
    }
  }
  return null;
}

/**
 * The note "Ask in chat" puts in the composer. Every line of the outside
 * agent's text is quoted, so none of it reads as the user's own words.
 */
export function formatExternalNotificationForChat(item: ExternalNotificationItem): string {
  const tag = singleLine(item.tag);
  const title = singleLine(item.title);
  const summary = singleLine(item.summary);
  const headline = tag ? `${tag} · ${summary}` : summary;
  const lines = [
    "Here is a note offered by a side agent:",
    ...quote(headline),
    ...(title ? quote(`**${title}**`) : []),
    ...quote(item.body ?? ""),
    "Answer this note straight away.",
  ];
  return lines.join("\n");
}

function singleLine(value: string | null | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

function quote(text: string): Array<string> {
  const trimmed = text.trim();
  return trimmed.length === 0 ? [] : trimmed.split("\n").map((line) => `> ${line}`);
}
