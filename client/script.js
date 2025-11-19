document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("shortener-form");
  const longUrlInput = document.getElementById("long-url");
  const shortLinkAnchor = document.getElementById("short-link");
  const messageDisplay = document.getElementById("message");
  const copyButton = document.getElementById("copy-button");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const longUrl = longUrlInput.value;
    const apiEndpoint = "/urls";

    shortLinkAnchor.textContent = "";
    shortLinkAnchor.href = "";
    messageDisplay.textContent = "Shortening...";
    copyButton.style.display = "none";

    try {
      const response = await fetch(apiEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ link: longUrl }),
      });

      const result = await response.json();

      if (response.ok) {
        const shortUrl = result.data.shortUrl;

        messageDisplay.textContent = "Success! Your shortened URL is:";
        shortLinkAnchor.textContent = shortUrl;
        shortLinkAnchor.href = shortUrl;
        copyButton.style.display = "inline-block";
      } else {
        const errorMessage = result.message || "An unknown error occurred.";
        messageDisplay.textContent = `Error: ${errorMessage}`;
        shortLinkAnchor.textContent = "";
      }
    } catch (error) {
      console.error("Fetch error:", error);
      messageDisplay.textContent = "Connection error. Is the server running?";
    }
  });

  copyButton.addEventListener("click", () => {
    const shortUrl = shortLinkAnchor.href;
    navigator.clipboard
      .writeText(shortUrl)
      .then(() => {
        alert("Short URL copied to clipboard!");
      })
      .catch((err) => {
        console.error("Could not copy text: ", err);
        alert("Failed to copy. Please copy manually.");
      });
  });
});
