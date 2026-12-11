import styled from "styled-components";
import { chartPanel } from "../../../styles/mixins";
import { cssVar } from "../../../styles/theme";

export const Content = styled.div`
  ${chartPanel}
  padding: 1rem;
  margin: 0 auto;
  transition: ${cssVar.transition};

  height: 19.25rem;
  width: 33rem;

  &:hover {
    border-color: rgba(56, 189, 248, 0.35);
  }

  @media (max-width: 768px) {
    height: 31rem;
    width: 45rem;
  }
  @media (max-width: 375px) {
    height: 25rem;
    width: 25rem;
  }
  @media (max-width: 360px) {
    width: 24rem;
  }
`;
