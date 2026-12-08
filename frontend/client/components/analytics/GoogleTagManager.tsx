import Script from "next/script";

// Every container reads the same dataLayer, so each tag (e.g. a given
// Analytics or Ads ID) should be set up in only one of them.
const GTM_IDS = ["GTM-PTK25K5R", "GTM-PL2PSH27", "GTM-PTCNPW8D"];

export function GoogleTagManager() {
  return (
    <>
      <Script id="google-tag-manager" strategy="beforeInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
${JSON.stringify(GTM_IDS)}.forEach(function(id){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+id;document.head.appendChild(s);});`}
      </Script>
      {/* Fallback for visitors with JavaScript turned off */}
      {GTM_IDS.map((id) => (
        <noscript key={id}>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${id}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
      ))}
    </>
  );
}
