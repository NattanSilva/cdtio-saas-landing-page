import Image from 'next/image'
import CheckIcon from '../../assets/check-icon.svg'

export function Price() {
  return (
    <section>
      <div>
        <h4>Preço Simples e Transparente</h4>
        <p>
          Pra que inúmeros planos quando nós sabemos exatamente o que é melhor
          para você? Assine o nosso plano mensal Pro Premium VIP e garanta
          mensalmente um ebook novo de programação. E por menos de um café por
          dia.
        </p>
      </div>
      <div>
        <h4>Plano Pro Premium VIP</h4>
        <p>Tudo que você precisa para seus estudos</p>
        <p>
          R$29 <strong>/mês</strong>
        </p>
        <ul>
          <li>
            <Image src={CheckIcon} alt='Check Icon' width={24} height={24} />
            <span>1 ebook por mês</span>
          </li>
          <li>
            <Image src={CheckIcon} alt='Check Icon' width={24} height={24} />
            <span>Curadoria especial</span>
          </li>
          <li>
            <Image src={CheckIcon} alt='Check Icon' width={24} height={24} />
            <span>Acesso ilimitado</span>
          </li>
          <li>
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
    </section>
  )
}
