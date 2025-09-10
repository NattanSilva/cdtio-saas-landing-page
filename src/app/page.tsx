import { BaseSection } from '@/components/BaseSection'
import { Features } from '@/components/Features'
import { Footer } from '@/components/Footer'
import { Price } from '@/components/Price'

export default function Home() {
  return (
    <main>
      <BaseSection transprent={false}>
        <Features />
      </BaseSection>
      <BaseSection transprent={true}>
        <Price />
      </BaseSection>
      <BaseSection transprent={false}>
        <Footer />
      </BaseSection>
    </main>
  )
}
