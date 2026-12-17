function icon(lines) {
  return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lines}</svg>`;
}

export const categories = {
  food: { label: "Food", color: "#ff8a78", icon: icon('<path d="M4 3v5a3 3 0 0 0 6 0V3M7 3v18M18 3c-2 0-4 4-4 7v3h4m0-10v18"/>') },
  cafe: { label: "Cafés", color: "#e9b58c", icon: icon('<path d="M4 10h12v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zm12 1h2a2.5 2.5 0 0 1 0 5h-2M3 22h17M7 7V4m4 3V2"/>') },
  pub: { label: "Pubs & bars", color: "#e9c991", icon: icon('<path d="M6 4h10l-1.5 7v8a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-8zm1 6h8m1.5-3H19a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-4"/>') },
  vintage: { label: "Shops & markets", color: "#f6acdf", icon: icon('<path d="m12 3 9 6-3 5-3-1v8H9v-8l-3 1-3-5 9-6Zm-3 2a3 3 0 0 0 6 0"/>') },
  culture: { label: "Culture", color: "#8fe5dd", icon: icon('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="m4 17 5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="8.5" r="1.5"/>') },
  cinema: { label: "Cinema", color: "#a8adff", icon: icon('<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M8 4v16m8-16v16M3 9h5m8 0h5M3 15h5m8 0h5"/>') },
  music: { label: "Live music", color: "#a6d984", icon: icon('<path d="M9 18V6l12-3v12M9 9l12-3"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="18" cy="15" rx="3" ry="2"/>') },
  listening: { label: "Listening bars", color: "#83baff", icon: icon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.5"/><path d="M8 8a5.7 5.7 0 0 0 0 8m8-8a5.7 5.7 0 0 1 0 8"/>') },
  nightlife: { label: "Clubs & queer nights", color: "#dc9ffb", icon: icon('<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/><path d="M17 3v6m-3-3h6"/>') }
};
