import { FC, useEffect, useState } from 'react'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import { StyleSheetManager, ThemeProvider } from 'styled-components'
import isPropValid from '@emotion/is-prop-valid'
import { ThemeProvider as NextThemesProvider, useTheme } from 'next-themes'

import GlobalStyle from '../styles/globalStyles'
import { darkTheme, lightTheme } from '../styles/themes'
import LayoutContainer from '../components/LayoutContainer'

import '../styles/fonts.css'

// Styled components v6 needs this to behave like v5 without showing the special props warning / error
function shouldForwardProp(propName: any, target: any) {
  if (typeof target === 'string') {
    // For HTML elements, forward the prop if it is a valid HTML attribute
    return isPropValid(propName)
  }
  // For other elements, forward all props
  return true
}

const MyApp: FC<AppProps> = ({ Component, pageProps }) => {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange>
      <AppTheme Component={Component} pageProps={pageProps} />
    </NextThemesProvider>
  )
}

type AppThemeProps = Pick<AppProps, 'Component' | 'pageProps'>

const AppTheme: FC<AppThemeProps> = ({ Component, pageProps }) => {
  const [isMounted, setIsMounted] = useState(false)
  const { resolvedTheme } = useTheme()

  const theme = resolvedTheme === 'dark' ? darkTheme : lightTheme

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <StyleSheetManager shouldForwardProp={shouldForwardProp}>
      <ThemeProvider theme={theme}>
        <Head>
          <meta
            name="viewport"
            content="initial-scale=1.0, width=device-width"
            key="viewport"
          />
        </Head>
        <GlobalStyle />
        {isMounted && (
          <LayoutContainer>
            <Component {...pageProps} />
          </LayoutContainer>
        )}
      </ThemeProvider>
    </StyleSheetManager>
  )
}

export default MyApp
