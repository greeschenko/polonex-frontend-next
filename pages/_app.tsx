import React, { useEffect } from "react";
import { AppProps } from "next/app";
import Script from "next/script";
import { ThemeProvider, CssBaseline } from "@material-ui/core";
import { MuiPickersUtilsProvider } from "@material-ui/pickers";
import DateFnsUtils from "@date-io/date-fns";
import { theme } from "../theme";
import "react-image-lightbox/style.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Remove the server-side injected CSS after hydration (MUI v4).
    const jssStyles = document.querySelector("#jss-server-side");
    if (jssStyles?.parentElement) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <MuiPickersUtilsProvider utils={DateFnsUtils}>
        <CssBaseline />
        <Component {...pageProps} />
        <Script
          id="binotel-widget"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(d, w, s) {
                var widgetHash = 'i4u7h83qu60d78nbeat1', gcw = d.createElement(s);
                gcw.type = 'text/javascript'; gcw.async = true;
                gcw.src = '//widgets.binotel.com/getcall/widgets/' + widgetHash + '.js';
                var sn = d.getElementsByTagName(s)[0];
                sn.parentNode.insertBefore(gcw, sn);
              })(document, window, 'script');
            `,
          }}
        />
      </MuiPickersUtilsProvider>
    </ThemeProvider>
  );
}
