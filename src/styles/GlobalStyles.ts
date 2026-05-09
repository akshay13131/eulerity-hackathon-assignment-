import { createGlobalStyle } from 'styled-components'

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Sora:wght@500;600;700&display=swap');

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    font-family: 'Plus Jakarta Sans', sans-serif;
    line-height: 1.55;
    letter-spacing: -0.01em;
    color: ${({ theme }) => theme.colors.text};
    background:
      radial-gradient(circle at top left, rgba(255, 215, 179, 0.65), transparent 30%),
      radial-gradient(circle at top right, rgba(17, 17, 17, 0.08), transparent 28%),
      linear-gradient(180deg, #f9f3ea 0%, #efe6db 100%);
    min-height: 100vh;
  }

  body::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.22) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.22) 1px, transparent 1px);
    background-size: 36px 36px;
    mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.45), transparent 88%);
    z-index: -1;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
  }

  h1,
  h2,
  h3,
  h4 {
    letter-spacing: -0.03em;
  }

  img {
    display: block;
    max-width: 100%;
  }

  #root {
    min-height: 100vh;
  }

  ::selection {
    background: rgba(17, 17, 17, 0.16);
  }
`
