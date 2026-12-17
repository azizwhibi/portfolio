export interface ChatStreamResult {
  content: string;
  error?: string;
}

interface ChatStreamEvent {
  delta?: unknown;
  error?: unknown;
}

function parseEventBlock(block: string): ChatStreamEvent[] {
  const events: ChatStreamEvent[] = [];
  for (const rawLine of block.split("\n")) {
    const line = rawLine.replace(/\r$/, "");
    if (!line.startsWith("data:")) continue;
    const payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") continue;
    try {
      const parsed: unknown = JSON.parse(payload);
      if (parsed && typeof parsed === "object") {
        events.push(parsed as ChatStreamEvent);
      }
    } catch {
      // Ignore keep-alive comments or malformed events.
    }
  }
  return events;
}

/**
 * Reads an SSE response from /api/chat and reports each text delta as it arrives.
 */
export async function readChatStream(
  response: Response,
  onDelta: (delta: string) => void
): Promise<ChatStreamResult> {
  if (!response.body) {
    return { content: "", error: "The chat response stream was empty." };
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let content = "";
  let error: string | undefined;

  const handleBlock = (block: string) => {
    for (const event of parseEventBlock(block)) {
      if (typeof event.delta === "string" && event.delta.length > 0) {
        content += event.delta;
        onDelta(event.delta);
      } else if (typeof event.error === "string" && event.error) {
        error = event.error;
      }
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    buffer = buffer.replace(/\r\n/g, "\n");

    let boundary = buffer.indexOf("\n\n");
    while (boundary !== -1) {
      handleBlock(buffer.slice(0, boundary));
      buffer = buffer.slice(boundary + 2);
      boundary = buffer.indexOf("\n\n");
    }
  }

  buffer += decoder.decode();
  buffer = buffer.replace(/\r\n/g, "\n");
  if (buffer.trim()) {
    handleBlock(buffer);
  }

  return error ? { content, error } : { content };
}
