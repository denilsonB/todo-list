import Container from "../components/container";
import Logo from "../assets/icons/pencil.svg?react"

export default function Header() {
  return (
    <Container className="mt-3 md:mt-20" as="header">
      <Logo className="h-9 md:h-12"/> TODO LIST
    </Container>
  )
}