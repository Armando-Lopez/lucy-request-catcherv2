<script lang="ts">
  import Tabs from "@/lib/Tabs.svelte";
  import About from "@/modules/about/About.svelte";

  const tabs = [
    { id: "tab1", label: "Telaraña" },
    { id: "tab2", label: "Nuevo/Editar" },
    { id: "tab3", label: "Espiar peticiones" },
    { id: "tab4", label: "Opciones" },
    { id: "tab5", label: "Acerca", content: About },
  ];
</script>

<div class="px-4 flex">
  <h1 class="mb-5 text-2xl text-purple-800 font-bold">
    Lucy - Request catcher
  </h1>
  <span class="ml-auto text-5xl rotate-180">🕷️</span>
</div>

<Tabs {tabs} defaultTab="tab1" />
