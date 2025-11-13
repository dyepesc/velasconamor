import Header from '../Header'

export default function HeaderExample() {
  return <Header cartItemCount={3} onSearchChange={(value) => console.log('Search:', value)} />
}
