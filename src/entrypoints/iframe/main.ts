import { mount } from 'svelte';
import App from './App.svelte';
// import './tailwind_4.js';
import './style.css';

const app = mount(App, {
  target: document.getElementById('app')!,
});

export default app;
