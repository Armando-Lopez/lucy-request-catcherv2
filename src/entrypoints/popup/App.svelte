<script lang="ts">
  import Tabs from "@/lib/Tabs.svelte";
  import About from "@/modules/about/About.svelte";
  import Traps from "@/modules/traps/Traps.svelte";
  import Spies from "@/modules/request-spies/Spies.svelte";

  const tabs = [
    { id: "tab1", label: "Telaraña", content: Traps },
    { id: "tab2", label: "Nuevo/Editar" },
    { id: "tab3", label: "Espiar peticiones", content: Spies },
    { id: "tab4", label: "Opciones" },
    { id: "tab5", label: "Acerca", content: About },
  ];

  import { onMount } from "svelte";
  
  // Save original fetch for restoration or fallback
  
  // Intercept fetch globally in the iframe context
  onMount(() => {
    console.log("App mountedss");
    console.log(window);
    
  });
</script>

<div class="px-4 flex">
  <h1 class="mb-5 text-2xl text-purple-800 font-bold">
    Lucy - Request catcher
  </h1>
  <span class="ml-auto text-5xl rotate-180">🕷️</span>
</div>

<Tabs {tabs} defaultTab="tab1" />
