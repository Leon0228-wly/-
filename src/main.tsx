import { render } from 'preact'
import { Provider } from 'preact-redux'
import { store } from './store'
import './index.css'
import App from './app'
import './data/mock'

render(
  <Provider store={store}>
    <App />
  </Provider>, 
  document.getElementById('app') as HTMLElement
)
