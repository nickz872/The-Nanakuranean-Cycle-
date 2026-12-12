/* Set only to the verified, published campaign URL (https://www.gofundme.com/f/...). */
(() => {
  "use strict";
  const campaignUrl = "";
  const link = document.getElementById("gofundme-link");
  const status = document.getElementById("gofundme-status");
  if (!link || !status || !campaignUrl) return;
  try {
    const url = new URL(campaignUrl);
    if (url.protocol !== "https:" || !["www.gofundme.com","gofundme.com"].includes(url.hostname) ||
        url.username || url.password || url.port || !/^\/f\/[a-zA-Z0-9-]+\/?$/.test(url.pathname)) return;
    link.href = url.origin + url.pathname;
    link.hidden = false;
    status.textContent = "You will continue to our official GoFundMe fundraiser. GoFundMe handles the payment securely.";
  } catch { /* Keep checkout unavailable for invalid configuration. */ }
})();
