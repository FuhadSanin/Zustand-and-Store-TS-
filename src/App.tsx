import './App.css'
import './component/Counter'
import Counter from './component/Counter'
import { Login } from './component/Login';
import { useCounterStore, useUserStore } from './store'

function App() {
  const {count} = useCounterStore();
  const {name} = useUserStore();
  return (
    <div>
      <Login/>
      <Counter count={count} user={name}/>
    </div>
  )
}

export default App
