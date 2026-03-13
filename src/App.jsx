import { useState } from 'react'
import SignUp from './screens/SignUp'
import OnboardingQuiz from './screens/OnboardingQuiz'
import Home from './screens/Home'
import Create from './screens/Create'
import TemplateGenerate from './screens/TemplateGenerate'
import Gallery from './screens/Gallery'
import Profile from './screens/Profile'
import ModelSetup from './screens/ModelSetup'
import TrendingContent from './screens/TrendingContent'
import ContentFeed from './screens/ContentFeed'
import BottomNav from './components/BottomNav'

const NAV_SCREENS = ['home', 'create', 'gallery']

export default function App() {
  const [screen, setScreen] = useState('signup')
  const [direction, setDirection] = useState('forward')
  const [animKey, setAnimKey] = useState(0)
  const [onboarded, setOnboarded] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [aiModels, setAiModels] = useState([])
  const [selectedGoals, setSelectedGoals] = useState(['social'])
  const [selectedContent, setSelectedContent] = useState(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const navigate = (target, dir = 'forward', data = {}) => {
    setDirection(dir)
    setAnimKey(k => k + 1)
    if (data.template) setSelectedTemplate(data.template)
    if (data.goals) setSelectedGoals(data.goals)
    if (data.model) setAiModels(prev => [...prev, data.model])
    if (data.content) setSelectedContent(data.content)
    setScreen(target)
    if (target === 'home' && !onboarded) setOnboarded(true)
  }

  const showBottomNav = onboarded && NAV_SCREENS.includes(screen) && !sheetOpen

  const animClass = direction === 'forward' ? 'screen-enter-right' : 'screen-enter-left'

  const screenProps = { navigate, selectedTemplate, aiModels, selectedGoals, selectedContent, onSheetChange: setSheetOpen, onboarded }

  const renderScreen = () => {
    switch (screen) {
      case 'signup':            return <SignUp           {...screenProps} />
      case 'onboarding':        return <OnboardingQuiz   {...screenProps} />
      case 'home':              return <Home             {...screenProps} />
      case 'create':            return <Create           {...screenProps} />
      case 'template-generate': return <TemplateGenerate {...screenProps} />
      case 'gallery':           return <Gallery          {...screenProps} />
      case 'profile':           return <Profile          {...screenProps} />
      case 'model-setup':       return <ModelSetup       {...screenProps} />
      case 'trending-content':  return <TrendingContent  {...screenProps} />
      case 'content-feed':      return <ContentFeed      {...screenProps} />
      default:                  return <SignUp           {...screenProps} />
    }
  }

  return (
    <div className="relative flex flex-col h-dvh overflow-hidden" style={{ background: '#0A0612' }}>
      {/* Screen Area */}
      <div
        key={animKey}
        className={`flex-1 relative overflow-hidden ${animClass}`}
        style={{ paddingBottom: 0 }}
      >
        {renderScreen()}
      </div>

      {/* Bottom Nav */}
      {showBottomNav && (
        <BottomNav currentScreen={screen} navigate={navigate} />
      )}
    </div>
  )
}
