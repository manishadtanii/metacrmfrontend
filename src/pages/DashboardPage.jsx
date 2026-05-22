import { Link } from 'react-router-dom';
import { Users, UserPlus, Target, CheckCircle } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import LeadChart from '../components/LeadChart';
import LeadTable from '../components/LeadTable';
import { useLeadStats, useLeads } from '../hooks/useLeads';
import './DashboardPage.css';

/**
 * DashboardPage — Main overview with stats, chart, and recent leads
 */
export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useLeadStats();
  const { data: recentData, isLoading: recentLoading } = useLeads({ limit: 10 });

  const recentLeads = recentData?.leads ?? [];

  return (
    <div className="dashboard">
      {/* Welcome header */}
      <div className="dashboard__welcome">
        <h1 className="dashboard__welcome-title">Welcome back! 👋</h1>
        <p className="dashboard__welcome-subtitle">Here's your lead overview</p>
      </div>

      {/* Stats cards — staggered animation via animDelay */}
      <div className="dashboard__stats-grid">
        <StatsCard
          title="Total Leads"
          value={statsLoading ? '…' : (stats?.total ?? 0).toLocaleString()}
          icon={Users}
          trend={stats?.totalTrend}
          trendUp={stats?.totalTrendUp ?? true}
          accentColor="#10b981"
          animDelay={0}
        />
        <StatsCard
          title="New Leads Today"
          value={statsLoading ? '…' : (stats?.newToday ?? 0).toLocaleString()}
          icon={UserPlus}
          trend={stats?.newTodayTrend}
          trendUp={stats?.newTodayTrendUp ?? true}
          accentColor="#06b6d4"
          animDelay={80}
        />
        <StatsCard
          title="Qualified"
          value={statsLoading ? '…' : (stats?.qualified ?? 0).toLocaleString()}
          icon={Target}
          trend={stats?.qualifiedTrend}
          trendUp={stats?.qualifiedTrendUp ?? true}
          accentColor="#a855f7"
          animDelay={160}
        />
        <StatsCard
          title="Converted"
          value={statsLoading ? '…' : (stats?.converted ?? 0).toLocaleString()}
          icon={CheckCircle}
          trend={stats?.convertedTrend}
          trendUp={stats?.convertedTrendUp ?? true}
          accentColor="#10b981"
          animDelay={240}
        />
      </div>

      {/* Lead Activity Chart */}
      <div className="dashboard__chart">
        <LeadChart />
      </div>

      {/* Recent Leads */}
      <div className="dashboard__recent">
        <div className="dashboard__recent-header">
          <h2 className="dashboard__recent-title">Recent Leads</h2>
          <Link to="/leads" className="dashboard__recent-link">
            View all →
          </Link>
        </div>
        <LeadTable leads={recentLeads} loading={recentLoading} />
      </div>
    </div>
  );
}
