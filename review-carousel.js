document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector("#reviews .overflow-x-auto");

  if (!container) return;

  let scrollAmount = 0;
  const cardWidth = 350; // Width of each card + gap
  const gap = 24; // Gap between cards
  const scrollStep = cardWidth + gap;

  // Auto scroll every 3.5 seconds
  setInterval(() => {
    scrollAmount += scrollStep;

    // Reset to start when reaching the end
    if (scrollAmount >= container.scrollWidth - container.clientWidth) {
      scrollAmount = 0;
    }

    container.scrollTo({
      left: scrollAmount,
      behavior: "smooth",
    });
  }, 3500);
});