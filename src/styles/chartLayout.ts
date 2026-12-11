// Moldura visual compartilhada pelas telas de grafico.
import styled from "styled-components";
import { cssVar } from "./theme";
import { chartPanel } from "./mixins";

export const ChartContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  padding: 0.25rem;

  h1 {
    font-size: 1.875rem;
    font-weight: 600;
    margin-left: 2.5rem;
    color: ${cssVar.textPrimary};
  }

  @media (max-width: 768px) {
    padding: 0.25rem 0.25rem 1rem 0.25rem;
  }
  @media (max-width: 375px) {
    padding: 0;

    h1 {
      text-align: center;
      margin-left: 0;
    }
  }
`;

export const ChartContent = styled.div`
  width: 100%;
  height: calc(100% - 0.5rem);
  padding: 1.25rem 0;
  margin: 0 auto;
  border-top: 1px solid ${cssVar.border};
  overflow-y: auto;

  @media (max-width: 768px) {
    height: calc(100% - 2.5rem);
  }
  @media (max-width: 375px) {
    padding: 1.25rem 0.25rem;
  }
`;

export const ResponsiveContent = styled.div`
  ${chartPanel}
  height: 100%;
  padding: 0.75rem;
  margin: 0 auto;

  @media (max-width: 768px) {
    height: 90%;
  }
  @media (max-width: 414px) {
    height: 80%;
  }
`;
