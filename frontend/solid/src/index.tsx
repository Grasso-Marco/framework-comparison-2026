import { render } from '@solidjs/web'
import Layout from './components/Layout'
import { Router } from './router'
import '../../shared/styles/main.scss'

// The router instance is the root component, its function child is the layout around the pages
render(() => <Router>{(props) => <Layout {...props} />}</Router>, document.getElementById('root')!)
