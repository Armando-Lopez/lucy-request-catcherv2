<script lang="ts">
  import { onMount } from "svelte";
  import type { Trap } from "@/types/trap";
  import { getTraps } from "@/modules/traps/get-traps";

  let traps = $state<Trap[]>([]);

  onMount(async () => {
    traps = await getTraps();
    console.log("traps", traps);
  });
  $effect(() => {
    // $inspect(traps);
  });
</script>

<div class="h-full space-y-4">
  <h1>Traps</h1>
</div>
