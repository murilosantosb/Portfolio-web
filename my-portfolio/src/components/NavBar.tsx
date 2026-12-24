import styled from 'styled-components'
const Header = styled.header`
  max-width: 1680px;
  margin: 0 auto;
  padding: 0 clamp(24px, 3.7vw, 64px);
  nav {
    height: 73px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #8b878e;
  }
  .brand {
    font-size: 30px;
    font-weight: 800;
    letter-spacing: -0.07em;
  }
  ul {
    display: flex;
    gap: clamp(24px, 3.4vw, 58px);
    list-style: none;
  }
  li a {
    position: relative;
    font-size: 15px;
    transition: color 0.25s;
  }
  li a::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -7px;
    height: 1px;
    background: #c7a5ff;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.25s;
  }
  li a:hover,
  li a:focus-visible {
    color: #d8c3ed;
  }
  li a:hover::after,
  li a:focus-visible::after {
    transform: scaleX(1);
  }
  @media (max-width: 500px) {
    nav {
      height: 68px;
    }
    .brand {
      font-size: 25px;
    }
    ul {
      gap: 18px;
    }
    li a {
      font-size: 13px;
    }
  }
`
export default function NavBar() {
  return (
    <Header>
      <nav aria-label="Navegação principal">
        <a className="brand" href="#home" aria-label="Murilo, início">
          murilo.
        </a>
        <ul>
          <li>
            <a href="#projects">Projetos</a>
          </li>
          <li>
            <a href="#about">Sobre</a>
          </li>
          <li>
            <a href="#contact">Contato</a>
          </li>
        </ul>
      </nav>
    </Header>
  )
}
