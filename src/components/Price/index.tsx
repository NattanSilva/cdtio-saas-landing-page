import { PriceCard } from '../PriceCard'
import './styles.css'

export function Price() {
  return (
    <div className='price-container'>
      <div className='description-container'>
        <h4>Preço Simples e Transparente</h4>
        <p>
          Pra que inúmeros planos quando nós sabemos exatamente o que é melhor
          para você? Assine o nosso plano mensal Pro Premium VIP e garanta
          mensalmente um ebook novo de programação. E por menos de um café por
          dia.
        </p>
      </div>
      <PriceCard />
    </div>
  )
}
