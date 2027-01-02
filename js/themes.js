/**
 * Editable theme registry for The White Ship.
 *
 * You can rename themes, reorder them, change the custom background
 * illustration path, or add a new theme ID here and match it in css/style.css
 * under html[data-theme="..."].
 */
window.THEMES = [
  {
    id: "parchment",
    label: "Parchment",
    description: "Classic warm storybook paper",
  },
  {
    id: "dark",
    label: "Dark",
    description: "Night lake mode for dim rooms",
  },
  {
    id: "issyk_kul",
    label: "Issyk-Kul",
    description: "Illustrated lake & mountain theme",
    // Swap this path anytime if you want a different illustration
    background: "assets/backgrounds/theme_issyk_kul.svg",
  },
];
