import RouteContainer from './app/componant/RouteContainer'
import { AuthProvider } from './app/configurations/useAuth'
import NetworkProvider from './app/configurations/common/useNetwork'
import ToastProvider from './app/configuration/toast/ToastProvider'
import { ThemeProvider } from './app/componant/base/theme/ThemeContext'

function App() {

  return (
    <>
      <ToastProvider>
        <NetworkProvider>
          <ThemeProvider>
            <AuthProvider>
              <RouteContainer />
            </AuthProvider >
          </ThemeProvider>
        </NetworkProvider>
      </ToastProvider >
    </>
  )
}

export default App
