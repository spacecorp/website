import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

const SUPPORT_URL = 'https://buymeacoffee.com/spacecorp';

const Wrapper = styled.div`
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
`;

const Toggle = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(12px);
  color: #fff;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-1px);
    border-color: #00999a;
  }
`;

const Panel = styled.div`
  width: min(320px, calc(100vw - 40px));
  padding: 20px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(10, 10, 10, 0.95);
  backdrop-filter: blur(16px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  color: #d8d8d8;
  line-height: 1.6;

  h2 {
    margin: 0 0 8px;
    font-size: 1.1rem;
    color: #fff;
  }

  p {
    margin: 0 0 16px;
    font-size: 0.95rem;
  }
`;

const CoffeeLink = styled.a`
  display: block;
  padding: 12px 16px;
  border-radius: 10px;
  background: #00999a;
  color: #fff;
  text-align: center;
  font-weight: 500;
  transition: background 0.2s ease;

  &:hover {
    background: #00b3b4;
  }
`;

const Small = styled.span`
  display: block;
  margin-top: 10px;
  font-size: 0.8rem;
  color: #9a9a9a;
  text-align: center;
`;

export function SupportButton() {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <Wrapper ref={wrapperRef}>
      {open && (
        <Panel id="support-panel" role="dialog" aria-labelledby="support-title">
          <h2 id="support-title">Support Space Corp</h2>
          <p>
            Space Corp makes free tools, addons and 3D work. If something we made saved you time or
            made you smile, you can buy us a coffee as a one-off thank-you.
          </p>
          <CoffeeLink href={SUPPORT_URL} target="_blank" rel="noopener">
            ☕ Buy us a coffee
          </CoffeeLink>
          <Small>Opens Buy Me a Coffee in a new tab.</Small>
        </Panel>
      )}
      <Toggle
        type="button"
        aria-expanded={open}
        aria-controls="support-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true">☕</span> Support Space Corp
      </Toggle>
    </Wrapper>
  );
}
