<script lang="ts">
  import type { Component, Snippet } from "svelte";

  interface Tab {
    id: string;
    label: string;
    content?: Snippet | Component<any>;
  }

  function isSnippet(
    content: Snippet | Component<any> | undefined
  ): content is Snippet {
    return (
      content !== undefined &&
      typeof content === "function" &&
      "render" in content
    );
  }

  interface Props {
    tabs: Tab[];
    defaultTab?: string;
    onTabChange?: (event: { tabId: string }) => void;
  }

  const { tabs, defaultTab = "", onTabChange }: Props = $props();

  let activeTabId = $state(defaultTab || tabs[0]?.id || "");
  let tabsContainer: HTMLDivElement;
  let initialized = $state(false);

  $effect(() => {
    // Initialize activeTabId only once
    if (!initialized) {
      if (defaultTab && tabs.some((t) => t.id === defaultTab)) {
        activeTabId = defaultTab;
      } else if (!activeTabId && tabs.length > 0) {
        activeTabId = tabs[0].id;
      }
      initialized = true;
    }
  });

  function selectTab(tabId: string) {
    console.log("selectTab", tabId);
    activeTabId = tabId;
    // Scroll to top when switching tabs
    if (tabsContainer) {
      tabsContainer.scrollTo(0, 0);
    }
    onTabChange?.({ tabId });
  }
</script>

<!-- Tab Buttons -->
<div class="flex border-b border-purple-300">
  {#each tabs as tab}
    <button
      type="button"
      class="px-4 py-2 text-sm font-medium hover:text-purple-700 border-b-2 border-transparent focus:outline-none transition-colors {activeTabId ===
      tab.id
        ? 'text-purple-700 border-purple-700'
        : ''}"
      onclick={() => selectTab(tab.id)}
    >
      {tab.label}
    </button>
  {/each}
</div>

<!-- Tab Content Container -->
<div bind:this={tabsContainer} class="flex-1 overflow-y-auto px-5 pt-3 mb-1">
  {#each tabs as tab}
    <div class="tab-content h-full {activeTabId === tab.id ? '' : 'hidden'}">
      {#if tab.content}
        {#if isSnippet(tab.content)}
          {@render tab.content()}
        {:else}
          {@const Component = tab.content}
          <Component />
        {/if}
      {/if}
    </div>
  {/each}
</div>
