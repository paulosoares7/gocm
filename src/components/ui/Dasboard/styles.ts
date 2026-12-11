import styled from "styled-components";

export const Container = styled.div`
  height: calc(100vh - 3.5rem);
  max-height: 768px;
  max-width: 1920px;

  padding: 0.5rem 0;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    max-height: 1024px;
  }

  @media (max-width: 375px) {
    padding: 0.25rem 0;
  }
`;

export const ContentArticle = styled.article`
  width: calc(100% - 2rem);
  height: 100%;
  padding: 0;

  @media (max-width: 414px) {
    width: 100%;
  }
`;
