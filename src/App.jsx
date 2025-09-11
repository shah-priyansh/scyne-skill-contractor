import {HashRouter as Router, Routes, Route} from 'react-router-dom'
import {Layout} from './components/layout'
import {lazy} from "react";
import { useSelector, useDispatch } from 'react-redux';
import ErrorNotification from './components/ui/error-notification.jsx';
import { dismissError, retryConnection } from './redux/error/action-reducer.js';
import Summary from "@/pages/Summary.jsx";
import MyTimesheets from "@/pages/MyTimesheets.jsx";

const Profile = lazy(() => import('./pages/Profile'))
const HierarchyChart = lazy(() => import('./pages/HierarchyChart'))
const SkillsOverview = lazy(() => import('./pages/SkillsOverview'))
const Endorsement = lazy(() => import('./pages/Endorsement'))
const SkillsCategories = lazy(() => import('./pages/SkillsCategories'))

const routes = [
    {
        path: '/',
        title: 'My Skills / Profile',
        component: Profile
    },
    {
        path: '/profile',
        title: 'My Skills / Profile',
        component: Profile
    },
    {
        path: '/skills-overview',
        title: 'Organization/Teams / Skills Overview',
        component: SkillsOverview
    },
    {
        path: '/hierarchy',
        title: 'Organization/Teams / Organization Chart',
        component: HierarchyChart
    },
    {
        path: '/skill-categories',
        title: 'Organization/Teams / Skill Categories',
        component: SkillsCategories
    },
    {
        path: '/endorsement',
        title: 'Endorsement',
        component: Endorsement
    },
    {
        path: '/profile',
        title: 'Profile',
        component: Profile
    },

    {
        path: 'summary',
        title: 'Summary',
        component: Summary
    }
    ,
    {
        path: '/my-timesheets',
        title: 'My Timesheets',
        component: MyTimesheets
    },
]

const AppRoute = ({route}) => {
    const Component = route.component

    return (
        <Layout title={route.title}>
            <Component/>
        </Layout>
    )
}

function App() {
    const dispatch = useDispatch();
    const { currentError, isErrorVisible } = useSelector(state => state.error);

    const handleDismissError = () => {
        dispatch(dismissError());
    };

    const handleRetryConnection = () => {
        dispatch(retryConnection());
    };

    return (
        <>
            <Router>
                <Routes>
                    {routes.map((route) => (
                        <Route
                            key={route.path}
                            path={route.path}
                            element={<AppRoute route={route}/>}
                        />
                    ))}
                </Routes>
            </Router>
            
            <ErrorNotification
                error={currentError}
                show={isErrorVisible}
                onDismiss={handleDismissError}
                onRetry={handleRetryConnection}
            />
        </>
    )
}

export default App
