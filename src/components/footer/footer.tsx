import { component$ } from "@builder.io/qwik";

export const Footer = component$(() => (
  <footer>
    <p>© {new Date().getFullYear()} ARDALAN_AMINI // ALL RIGHTS RESERVED</p>
    <a href="#top">Back to top ↑</a>
  </footer>
));
