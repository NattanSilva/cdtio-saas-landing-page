import Image from 'next/image'
import FeaturesIlustration from '../../assets/features-mobile.svg'
import './styles.css'

export function Features() {
  return (
    <div>
      <h4 className='feature-title'>Como funciona?</h4>
      <Image
        className='feature-illustration'
        src={FeaturesIlustration}
        alt='Features'
        width={353}
        height={150}
      />
    </div>
  )
}
