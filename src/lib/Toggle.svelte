<script lang="ts">
  interface Props {
    value: boolean;
    onChange: (value: boolean) => void | Promise<void>;
    loading?: boolean;
    label?: string;
    description?: string;
    enabledText?: string;
    disabledText?: string;
    showStatus?: boolean;
    id?: string;
  }

  const {
    value,
    onChange,
    loading = false,
    label = "Toggle",
    description,
    enabledText = "Enabled",
    disabledText = "Disabled",
    showStatus = true,
    id = "toggle",
  }: Props = $props();

  async function handleToggle() {
    await onChange(!value);
  }
</script>

<div class="flex items-center justify-between">
  <div class="flex-1">
    {#if label}
      <label
        for={id}
        class="block text-sm font-semibold text-gray-700 mb-1 cursor-pointer"
      >
        {label}
      </label>
    {/if}
    {#if description}
      <p class="text-xs text-gray-500">{description}</p>
    {/if}
  </div>
  {#if loading}
    <div class="w-14 h-8 bg-gray-200 rounded-full animate-pulse"></div>
  {:else}
    <button
      {id}
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={value ? `Disable ${label.toLowerCase()}` : `Enable ${label.toLowerCase()}`}
      onclick={handleToggle}
      class="relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 {value
        ? 'bg-linear-to-r from-purple-600 to-indigo-600'
        : 'bg-gray-300'}"
    >
      <span
        class="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform duration-300 {value
          ? 'translate-x-7'
          : 'translate-x-1'}"
      ></span>
    </button>
  {/if}
</div>

{#if showStatus && !loading}
  <div
    class="mt-4 flex items-center gap-2 text-xs px-3 py-2 rounded-lg transition-colors duration-200 {value
      ? 'bg-green-50 text-green-700'
      : 'bg-gray-50 text-gray-600'}"
  >
    <span class="text-base">{value ? "✓" : "○"}</span>
    <span class="font-medium">
      {value ? enabledText : disabledText}
    </span>
  </div>
{/if}

