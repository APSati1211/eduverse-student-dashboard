import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import GlobalNav from './components/GlobalNav'
import Dashboard from './pages/Dashboard'
import MyLearningPath from './pages/MyLearningPath'
import MyCourses from './pages/MyCourses'
import AssignmentsLabs from './pages/AssignmentsLabs'
import WalletCredentials from './pages/WalletCredentials'
import AIMentor from './pages/AIMentor'
import CommunityLeaderboards from './pages/CommunityLeaderboards'
import ProfileSettings from './pages/ProfileSettings'

function App() {
  return (
    <div>
      <GlobalNav />
      <div style={{ paddingTop: '60px' }}>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/learning-path" element={<MyLearningPath />} />
            <Route path="/courses" element={<MyCourses />} />
            <Route path="/assignments" element={<AssignmentsLabs />} />
            <Route path="/wallet" element={<WalletCredentials />} />
            <Route path="/ai-mentor" element={<AIMentor />} />
            <Route path="/community" element={<CommunityLeaderboards />} />
            <Route path="/profile" element={<ProfileSettings />} />
          </Routes>
        </Layout>
      </div>
    </div>
  )
}

export default App

