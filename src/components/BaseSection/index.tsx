import './styles.css'

export function BaseSection({
  children,
  transprent = false,
}: Readonly<{ children: React.ReactNode; transprent: boolean }>) {
  return (
    <section className={`section-container ${transprent ? 'transprent' : ''}`}>
      {children}
    </section>
  )
}
