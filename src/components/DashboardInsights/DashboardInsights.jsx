import { BookOpen, TrendingUp, Users, Star } from "lucide-react";
import DarkLight from "../DarkLight/DarkLight";

const DashboardInsights = () => {
  return (
    <div className="min-h-screen bg-base-100 p-6">
      {/* Dark/Light toggle */}
      <DarkLight />

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral">
          📊 Book Haven Insights
        </h1>
        <p className="text-sm text-neutral/70 mt-1">
          Overview of your library activity and reader engagement
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard icon={<BookOpen />} title="Total Books" value="128" />
        <StatCard icon={<Users />} title="Active Readers" value="42" />
        <StatCard icon={<TrendingUp />} title="Monthly Growth" value="+18%" />
        <StatCard icon={<Star />} title="Avg Rating" value="4.6" />
      </div>

      {/* Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Popular Books */}
        <div className="bg-primary rounded-xl border border-secondary p-6">
          <h2 className="text-lg font-semibold  mb-4">
            📚 Most Popular Books
          </h2>
          <ul className="space-y-3 ">
            <li className="flex justify-between">
              <span>The Alchemist</span>
              <span className="font-medium">98 views</span>
            </li>
            <li className="flex justify-between">
              <span>Atomic Habits</span>
              <span className="font-medium">87 views</span>
            </li>
            <li className="flex justify-between">
              <span>Clean Code</span>
              <span className="font-medium">75 views</span>
            </li>
          </ul>
        </div>

        {/* Recent Activity */}
        <div className="bg-primary rounded-xl border border-secondary p-6">
          <h2 className="text-lg font-semibold  mb-4">
            🕒 Recent Activity
          </h2>
          <ul className="space-y-3 ">
            <li>✔ New book added: <strong>Deep Work</strong></li>
            <li>⭐ Rating updated for <strong>Atomic Habits</strong></li>
            <li>✏ Book edited: <strong>The Pragmatic Programmer</strong></li>
          </ul>
        </div>

        {/* Insight / Motivation */}
        <div className="bg-primary rounded-xl border border-secondary p-6">
          <h2 className="text-lg font-semibold mb-4">💡 Insight</h2>
          <p className="leading-relaxed">
            Readers engage more with self-development and fiction books.
            Consider adding more content in these categories to increase
            platform activity.
          </p>
        </div>
      </div>
    </div>
  );
};

// StatCard component
const StatCard = ({ icon, title, value }) => {
  return (
    <div className="bg-primary border border-secondary rounded-xl p-5 flex items-center gap-4">
      <div className="p-3 rounded-lg bg-accent text-accent-content">
        {icon}
      </div>
      <div>
        <p className="text-sm ">{title}</p>
        <p className="text-2xl font-bold ">{value}</p>
      </div>
    </div>
  );
};

export default DashboardInsights;
