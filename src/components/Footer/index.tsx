import Image from 'next/image'
import Logo from '../../assets/logo.svg'
import './styles.css'

export function Footer() {
  return (
    <footer>
      <div className='footer-description-container'>
        <h4>Pronto Para Mudar Sua Vida?</h4>
        <p>
          Faça como milhares de outras pessoas. Assine nosso produto e tenha
          garantido seus estudos{' '}
        </p>
      </div>
      <div className='footer-btn-container'>
        <button
          className='btn-dark full'
          style={{ fontSize: '14px' }}
          type='button'
        >
          Assine Agora
        </button>
        <p className='footer-invite'>
          Comece sua assinatura agora mesmo. Cancele quando quiser.
        </p>
      </div>
      <div className='footer-copyright-container'>
        <Image src={Logo} alt='Logo' width={129} height={40} />
        <p>&copy; 2024 LivroSaaS. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
