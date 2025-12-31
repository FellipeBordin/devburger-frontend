import Logo from '../../assets/LogoHamburger.svg'
import { SignOutIcon } from "@phosphor-icons/react"
import { useUser } from "../../hooks/UserContext"
import { Container, NavLinkContainer, Footer, NavLink  } from "./styles"
import { navLinks } from './NavLinks'
import { useResolvedPath } from 'react-router-dom'

export function SideNavAdmin() {
  const { logout } = useUser();
  const {pathname} = useResolvedPath();

  return (
    <Container>
      <img src={Logo} alt="Logo Hamburger" />

      <NavLinkContainer>
        {navLinks.map((link) => (
          <NavLink 
          key={link.id} 
          to={link.path}
          $isActive={pathname === link.path}>
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </NavLinkContainer>

      <Footer>
        <NavLink to="/login" onClick={logout}>
          <SignOutIcon />
          <span>Sair</span>
        </NavLink>
      </Footer>
    </Container>
  );
}
