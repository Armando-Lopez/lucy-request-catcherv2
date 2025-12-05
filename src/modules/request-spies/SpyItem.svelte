<script lang="ts">
  import type { RequestSpy } from "@/modules/request-spies/types";

  interface Props {
    spy: RequestSpy;
  }

  const { spy }: Props = $props();

  const bugMethod: Record<string, string> = {
    GET: "🦋",
    POST: "🪰",
    PUT: "🐝",
    DELETE: "🦟",
    PATCH: "🐞",
  };

  const prettyResponse =
    typeof spy.response === "string"
      ? spy.response
      : JSON.stringify(spy.response, null, 2);
  const methodEmoji = bugMethod[spy.method] || "";

  function handleCreateTrap() {
    // eventBus.emit(REQUEST_SPY, spy);
  }
</script>

<div class="border-b border-purple-300">
  <p class="wrap-break-word">🌐 {spy.webSite}</p>
  <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-1">
    <div class="flex items-center gap-1 flex-wrap">
      <span class="font-medium">{spy.method}</span>
      <span>-</span>
      <span
        class=" font-semibold {spy.statusCode < 400
          ? 'text-green-600'
          : 'text-red-600'}"
      >
        {spy.statusCode}
      </span>
    </div>
    <div class="ml-auto">
      <button
        type="button"
        class="w-full sm:w-auto px-3 py-2 sm:px-2 sm:py-1  text-white rounded-md bg-green-700 hover:bg-green-800 active:bg-green-900 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1"
        onclick={handleCreateTrap}
      >
        Crear trampa
      </button>
    </div>
  </div>
  <div class="text-wrap wrap-break-word overflow-hidden">
    <details class="group">
      <summary class="cursor-pointer break-all py-1">
        <span class="inline-block mr-1">{methodEmoji}</span>
        <span class="inline-block">{spy.url}</span>
      </summary>
      <pre
        class="mt-2 p-2 sm:p-3 bg-gray-50 rounded  overflow-x-auto max-h-64 sm:max-h-96 overflow-y-auto border border-gray-200">{prettyResponse}</pre>
    </details>
  </div>
</div>
