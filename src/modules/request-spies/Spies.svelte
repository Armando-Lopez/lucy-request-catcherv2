<script lang="ts">
  import { onMount } from "svelte";
  import type { RequestSpy } from "@/modules/request-spies/types";
  // import { getTraps } from "@/modules/request-spies/get-traps";
  import SpyItem from "@/modules/request-spies/SpyItem.svelte";
  import { spiesStore } from "@/services/storage";

  let spies = $state<RequestSpy[]>([]);

  onMount(async () => {
    spies = await spiesStore.getValue();
    spiesStore.watch((newValue) => {
      spies = newValue;
    });
    // traps = await getTraps();
  });
</script>

<div class="h-full space-y-1">
  <h1 class="text-base text-gray-500 font-medium px-1">
    Últimas 30 peticiones
  </h1>
  <div class="max-h-full">
    {#each spies as spy (spy.id)}
      <SpyItem {spy} />
    {/each}
  </div>
  {#if spies.length === 0}
    <div
      class="flex flex-col items-center justify-center py-8 px-4 text-center"
    >
      <p class="text-base text-gray-500 max-w-md leading-relaxed">
        Aquí podrás ver peticiones HTTP recientes y convertirlas fácilmente en
        nuevas trampas 🕵️‍♀️
      </p>
    </div>
  {/if}
</div>
