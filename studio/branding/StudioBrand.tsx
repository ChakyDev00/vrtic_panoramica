/* eslint-disable @next/next/no-img-element -- Standalone Sanity Studio is served by Vite. */
import type { HTMLAttributes } from "react";
import type { LayoutProps, NavbarProps } from "sanity";
import { createGlobalStyle, styled } from "styled-components";

const FontStyles = createGlobalStyle`
  @font-face { font-family: Fredoka; src: url('/static/fonts/fredoka-400.ttf') format('truetype'); font-style: normal; font-weight: 400; font-display: swap; }
  @font-face { font-family: Fredoka; src: url('/static/fonts/fredoka-500.ttf') format('truetype'); font-style: normal; font-weight: 500; font-display: swap; }
  @font-face { font-family: Fredoka; src: url('/static/fonts/fredoka-600.ttf') format('truetype'); font-style: normal; font-weight: 600; font-display: swap; }
  @font-face { font-family: Fredoka; src: url('/static/fonts/fredoka-700.ttf') format('truetype'); font-style: normal; font-weight: 700; font-display: swap; }
`;

const Wordmark = styled.span`
  position: relative;
  display: block;
  width: 150px;
  aspect-ratio: 777 / 279;
  overflow: hidden;

  img { position: absolute; top: 0; right: 0; height: 100%; width: auto; max-width: none; }
`;

export function PanoramicaWordmark(props: HTMLAttributes<HTMLSpanElement>) {
  return <Wordmark {...props}><img src="/static/logo-transparent.png" alt="Panoramica — lepši pogled na detinjstvo" width="1047" height="279" /></Wordmark>;
}

const BrandBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 10px 24px;
  background: #fff9e8;
  color: #173c3f;
  border-bottom: 1px solid #dce4d8;
  font-family: Fredoka, system-ui, sans-serif;

  p { margin: 0; font-size: 14px; line-height: 1.5; }
  strong { display: block; font-weight: 500; }
  small { color: #4d655f; font-size: 12px; }
  @media (max-width: 480px) {
    padding: 8px 14px;
    ${Wordmark} { width: 120px; flex-shrink: 0; }
    p { font-size: 12px; text-align: right; }
    small { display: none; }
  }
`;

export function StudioNavbar(props: NavbarProps) {
  return <>
    <BrandBar>
      <PanoramicaWordmark />
      <p><strong>Vaš kutak za uredjivanje sajta</strong><small>Fotografije, priče i mali svakodnevni koraci.</small></p>
    </BrandBar>
    {props.renderDefault(props)}
  </>;
}

export function StudioLayout(props: LayoutProps) {
  return <><FontStyles />{props.renderDefault(props)}</>;
}
