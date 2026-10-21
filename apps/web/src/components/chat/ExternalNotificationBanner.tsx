import type { OrchestrationV2NotificationResolution } from "@t3tools/contracts";
import type { ExternalNotificationItem } from "@t3tools/client-runtime/state/external-notifications";
import { LightbulbIcon } from "lucide-react";
import { useState } from "react";

import ChatMarkdown from "../ChatMarkdown";
import { Button } from "../ui/button";
import { ComposerBanner } from "./ComposerBanner";
import type { ComposerBannerStackContent } from "./ComposerBannerStack";

/**
 * A side agent's note, shown above the composer until the user answers it. The
 * line stays short; clicking it opens the title and body.
 */
function ExternalNotificationStrip(props: {
  readonly item: ExternalNotificationItem;
  readonly cwd: string | undefined;
  readonly onResolve: (resolution: OrchestrationV2NotificationResolution) => void;
  readonly onAsk: () => void;
}) {
  const { item } = props;
  const [expanded, setExpanded] = useState(false);
  const hasDetails = Boolean(item.title?.trim() || item.body?.trim());
  const line = item.tag?.trim() ? `${item.tag.trim()} · ${item.summary}` : item.summary;
  return (
    <>
      <ComposerBanner.Row layout="inline" data-external-notification="true">
        <ComposerBanner.Icon className="h-(--composer-banner-icon-column) self-start [&>svg]:size-3.5 bg-transparent">
          <LightbulbIcon aria-hidden="true" />
        </ComposerBanner.Icon>
        <ComposerBanner.Content className="whitespace-nowrap">
          {hasDetails ? (
            <button
              type="button"
              aria-expanded={expanded}
              className="min-w-0 truncate text-left font-medium leading-7 sm:leading-6"
              onClick={() => setExpanded((current) => !current)}
            >
              {line}
            </button>
          ) : (
            <span className="min-w-0 truncate font-medium leading-7 sm:leading-6">{line}</span>
          )}
        </ComposerBanner.Content>
        <ComposerBanner.Actions>
          <Button size="xs" variant="ghost" onClick={() => props.onResolve("acknowledged")}>
            Got it
          </Button>
          <Button size="xs" variant="ghost" onClick={() => props.onResolve("dismissed")}>
            Not useful
          </Button>
          <Button size="xs" variant="ghost" onClick={props.onAsk}>
            Ask in chat
          </Button>
        </ComposerBanner.Actions>
      </ComposerBanner.Row>
      {expanded && hasDetails ? (
        <ComposerBanner.Children className="ps-(--composer-banner-icon-column) pb-3">
          {item.title?.trim() ? <p className="font-medium">{item.title.trim()}</p> : null}
          {item.body?.trim() ? <ChatMarkdown text={item.body} cwd={props.cwd} /> : null}
        </ComposerBanner.Children>
      ) : null}
    </>
  );
}

export function externalNotificationBannerItem(input: {
  readonly item: ExternalNotificationItem;
  readonly cwd: string | undefined;
  readonly onResolve: (resolution: OrchestrationV2NotificationResolution) => void;
  readonly onAsk: () => void;
}): ComposerBannerStackContent {
  return {
    id: `external-notification:${input.item.id}`,
    variant: "info",
    priority: "notice",
    content: (
      <ExternalNotificationStrip
        item={input.item}
        cwd={input.cwd}
        onResolve={input.onResolve}
        onAsk={input.onAsk}
      />
    ),
  };
}
