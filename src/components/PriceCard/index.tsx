import Image from 'next/image'
import CheckIcon from '../../assets/check-icon.svg'

export function PriceCard() {
  return (
    <div className='plan-container'>
      <h4 className='plan-title'>Plano Pro Premium VIP</h4>
      <p className='plan-description'>
        Tudo que você precisa para seus estudos
      </p>
      <p className='plan-price'>
        R$29 <strong>/mês</strong>
      </p>
      <ul className='plan-features'>
        <li className='plan-features-item'>
          <Image src={CheckIcon} alt='Check Icon' width={24} height={24} />
          <span>1 ebook por mês</span>
        </li>
        <li className='plan-features-item'>
          <Image src={CheckIcon} alt='Check Icon' width={24} height={24} />
          <span>Curadoria especial</span>
        </li>
        <li className='plan-features-item'>
          <Image src={CheckIcon} alt='Check Icon' width={24} height={24} />
          <span>Acesso ilimitado</span>
        </li>
        <li className='plan-features-item'>
          <Image src={CheckIcon} alt='Check Icon' width={24} height={24} />
          <span>Cancele a qualquer momento</span>
        </li>
      </ul>
      <button
        type='button'
        className='btn-dark full'
        style={{ fontSize: '14px' }}
      >
        Assine Agora
      </button>
    </div>
  )
}
