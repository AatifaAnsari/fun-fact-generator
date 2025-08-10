const facts = [
    "Humans share about 60% of their DNA with bananas.",
    "There’s a species of jellyfish that can technically live forever.",
    "You can smell rain — it's called petrichor.",
    "Octopuses have nine brains and blue blood.",
    "Sharks are older than trees.",
    "Wombats poop cubes — and stack them to mark territory.",
    "If the Sun were the size of a white blood cell, the Milky Way would be the size of the U.S.",
    "A bolt of lightning is 5 times hotter than the surface of the sun."
  ];
  
  const explanations = [
    "All living things share some DNA — that 60% refers to the genes that perform basic life functions.",
    "Turritopsis dohrnii can revert to its younger form after maturity, basically resetting its life cycle.",
    "Petrichor is the earthy scent produced when rain hits dry ground, caused by plant oils and soil bacteria.",
    "They have a central brain and one mini-brain in each arm. Their blood uses copper, not iron, hence blue.",
    "Sharks have been around for over 400 million years. Trees evolved around 350 million years ago.",
    "The shape helps the poop stay in place. Their intestines compress it into cubes over time.",
    "This shows just how tiny our solar system is compared to the galaxy.",
    "Lightning can reach 30,000°C, while the Sun’s surface is “only” about 6,000°C."
  ];
  
  
  const factText = document.getElementById("fact");
  const explanationText = document.getElementById("explanation");
  const factBtn = document.getElementById("new-fact-btn");
  const explainBtn = document.getElementById("explain-btn");
  
  let currentFactIndex = 0;
  
  function getRandomColor() {
    const colors = ["#fce4ec", "#e3f2fd", "#e8f5e9", "#fff3e0", "#ede7f6", "#f3e5f5"];
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
  }
  
  factBtn.addEventListener("click", () => {
    factText.style.opacity = 0;
  
    setTimeout(() => {
      currentFactIndex = Math.floor(Math.random() * facts.length);
      factText.textContent = facts[currentFactIndex];
      document.body.style.backgroundColor = getRandomColor();
      factText.style.opacity = 1;
      explanationText.textContent = ""; // Clear previous explanation
    }, 300);
  });
  
  explainBtn.addEventListener("click", () => {
    explanationText.textContent = explanations[currentFactIndex];
  });
  