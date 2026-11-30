import Script from "next/script";
import { GOOGLE_ADS_ID } from "../../helpers/googleAds";

const GTM_ID = "GTM-MP2W8FKK";

export default function ConsentModeDefaults() {
  return (
    <Script id="google-consent-defaults" strategy="beforeInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;

        gtag('consent', 'default', {
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
          analytics_storage: 'denied',
          wait_for_update: 500
        });

        window.loadKomarovaGoogleTags = function () {
          if (window.__komarovaGoogleTagsLoaded) return;
          window.__komarovaGoogleTagsLoaded = true;

          var ads = document.createElement('script');
          ads.id = 'google-ads-gtag-js';
          ads.async = true;
          ads.src = 'https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}';
          document.head.appendChild(ads);
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ADS_ID}');

          window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
          var gtm = document.createElement('script');
          gtm.id = 'google-tag-manager-js';
          gtm.async = true;
          gtm.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
          document.head.appendChild(gtm);
        };

        (function () {
          var debugParams = ['gtm_debug', 'gtm_auth', 'gtm_preview'];
          var search = new URLSearchParams(window.location.search);
          var isDebugSession = debugParams.some(function (param) {
            return search.has(param);
          });

          if (!isDebugSession) {
            try {
              isDebugSession = sessionStorage.getItem('komarova_gtm_debug_session') === '1';
            } catch (e) {}
          }

          if (!isDebugSession) return;

          try {
            sessionStorage.setItem('komarova_gtm_debug_session', '1');
          } catch (e) {}

          gtag('consent', 'update', {
            ad_storage: 'granted',
            ad_user_data: 'granted',
            ad_personalization: 'granted',
            analytics_storage: 'granted'
          });
          window.loadKomarovaGoogleTags();
        })();
      `}
    </Script>
  );
}
