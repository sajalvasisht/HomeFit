import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { EquipmentProvider } from './context/EquipmentContext'
import { PlanProfileProvider } from './context/PlanProfileContext'
import { RootLayout } from './components/layout/RootLayout'
import { HomePage } from './pages/HomePage'
import { ProgressionsPage } from './pages/ProgressionsPage'
import { LibraryPage } from './pages/LibraryPage'
import { SplitsPage } from './pages/SplitsPage'

export default function App() {
  return (
    <BrowserRouter>
      <EquipmentProvider>
        <PlanProfileProvider>
          <Routes>
            <Route element={<RootLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/progressions" element={<ProgressionsPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/splits" element={<SplitsPage />} />
            </Route>
          </Routes>
        </PlanProfileProvider>
      </EquipmentProvider>
    </BrowserRouter>
  )
}
