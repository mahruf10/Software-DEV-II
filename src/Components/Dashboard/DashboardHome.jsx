import useAgent from '../Hooks/useAgent';
import useAdmin from '../Hooks/useAdmin';
import AdminHome from './AdminHome';
import AgentHome from './AgentHome';
import UserHome from './UserHome';



const DashboardHome = () => {
    const [isAgent, isAgentLoading] = useAgent();
    const [isAdmin, isAdminLoading] = useAdmin();

    if (isAgentLoading || isAdminLoading) {
        return <span className='loading loading-spinner loading-lg'></span>;
    }

    if (isAdmin) return <AdminHome />;
    if (isAgent) return <AgentHome />;
    return <UserHome />;
};

export default DashboardHome;