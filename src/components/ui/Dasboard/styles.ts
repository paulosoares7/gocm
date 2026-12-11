import styled from "styled-components";
import { IconButton } from "../IconButton";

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
    height: calc(100vh - 3.5rem);
    max-height: 1024px;
  }

  @media (max-width: 375px) {
    padding: 0.25rem 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

export const MenuButton = styled(IconButton).attrs({ variant: "outlined" })`
  position: relative;
  left: 0;
  top: -330px;
  width: 2.25rem;
  height: 2.25rem;

  @media (max-width: 768px) {
    left: 5px;
    top: -463px;
    width: 2.5rem;
    height: 2.5rem;
  }

  @media (max-width: 375px) {
    position: fixed;
    top: 7px;
    left: 15px;
  }
`;
export const ContentArticle = styled.article`
  width: calc(100% - 4rem);
  height: 100%;

  padding: 0;

  @media (max-width: 414px) {
    width: 100%;
  }
`;