document.addEventListener("DOMContentLoaded", () => {
  const tabContainer = document.querySelector("#book .flex.border-b");
  const buttons = Array.from(
    document.querySelectorAll("#book button.flex-1")
  );

  const ndisNotice = document.querySelector("#book .bg-amber-50");

  // Get form labels by searching for specific text
  const allLabels = Array.from(document.querySelectorAll("#book label"));
  
  const ndisNumberLabel = allLabels.find(l => 
    l.textContent.trim().includes("NDIS Number")
  );
  
  const agencyNameLabel = allLabels.find(l => 
    l.textContent.trim().includes("Agency Name")
  );
  
  const agencyEmailLabel = allLabels.find(l => 
    l.textContent.trim().includes("Agency Email")
  );

  if (buttons.length < 3 || !tabContainer) return;

  // Create sliding indicator
  const indicator = document.createElement("div");
  indicator.className = "absolute bottom-0 h-0.5 bg-primary transition-all duration-300 ease-out";
  indicator.style.position = "absolute";
  tabContainer.style.position = "relative";
  tabContainer.appendChild(indicator);

  /**
   * Tab logic:
   * 0 = Normal Customer (no NDIS fields)
   * 1 = NDIS Self-Managed (NDIS Number only)
   * 2 = NDIS Agency (NDIS Number + Agency Name + Agency Email)
   */
  function activate(index) {
    // Move indicator
    const activeBtn = buttons[index];
    const containerRect = tabContainer.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    indicator.style.left = `${btnRect.left - containerRect.left}px`;
    indicator.style.width = `${btnRect.width}px`;

    // Update button styles
    buttons.forEach((btn, i) => {
      const active = i === index;
      
      // Remove all state classes first
      btn.classList.remove(
        "text-[#0d1b12]", 
        "dark:text-white",
        "bg-green-50/50", 
        "dark:bg-[#1a3524]",
        "text-gray-500",
        "dark:text-gray-400"
      );
      
      // Add appropriate classes
      if (active) {
        btn.classList.add("text-[#0d1b12]", "dark:text-white", "bg-green-50/50", "dark:bg-[#1a3524]");
      } else {
        btn.classList.add("text-gray-500", "dark:text-gray-400");
      }
    });

    // Control field visibility based on selected tab
    if (index === 0) {
      // NORMAL CUSTOMER - hide all NDIS fields
      ndisNotice && (ndisNotice.style.display = "none");
      ndisNumberLabel && (ndisNumberLabel.style.display = "none");
      agencyNameLabel && (agencyNameLabel.style.display = "none");
      agencyEmailLabel && (agencyEmailLabel.style.display = "none");
    } 
    else if (index === 1) {
      // NDIS SELF-MANAGED - show NDIS Number only
      ndisNotice && (ndisNotice.style.display = "flex");
      ndisNumberLabel && (ndisNumberLabel.style.display = "block");
      agencyNameLabel && (agencyNameLabel.style.display = "none");
      agencyEmailLabel && (agencyEmailLabel.style.display = "none");
    } 
    else if (index === 2) {
      // NDIS AGENCY - show all NDIS fields
      ndisNotice && (ndisNotice.style.display = "flex");
      ndisNumberLabel && (ndisNumberLabel.style.display = "block");
      agencyNameLabel && (agencyNameLabel.style.display = "block");
      agencyEmailLabel && (agencyEmailLabel.style.display = "block");
    }
  }

  // Attach click handlers
  buttons.forEach((btn, index) => {
    btn.addEventListener("click", () => activate(index));
  });

  // Set default to NDIS Self-Managed
  activate(1);
});