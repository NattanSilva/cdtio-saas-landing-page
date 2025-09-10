import Image from 'next/image'
import Link from 'next/link'
import Logo from '../../assets/logo.svg'
import MenuHamburguer from '../../assets/menu-icon.svg'
import './styles.css'

export function Navbar() {
  return (
    <nav>
      <Image src={Logo} width={129} height={40} alt='Logo' />

      <button type='button'>
        <Image
          src={MenuHamburguer}
          width={24}
          height={24}
          alt='Menu Hamburguer'
        />
      </button>

      <ul>
        <li>
          <Link href='#'>Funcionamento</Link>
        </li>
        <li>
          <Link href='#'>Preço</Link>
        </li>
        <li>
          <Link className='nav-btn' href='#'>Login</Link>
        </li>
      </ul>
    </nav>
  )
}
