"use client";

import { useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top" as const,
      labels: {
        font: {
          size: 11,
        },
        color: "#374151",
      },
    },
    title: {
      display: false,
    },
  },
  scales: {
    x: {
      grid: {
        color: "#e5e7eb",
      },
      ticks: {
        font: {
          size: 10,
        },
        color: "#6b7280",
      },
    },
    y: {
      grid: {
        color: "#e5e7eb",
      },
      ticks: {
        font: {
          size: 10,
        },
        color: "#6b7280",
      },
    },
  },
};

const generateAnimatedData = () => {
  // Global anime streaming data - revenue in millions
  const baseRevenue = [890, 1200, 1450, 1680, 1320, 1550, 1780, 2100, 2350, 1950, 1680, 2280];
  const variance = 0.08;
  return baseRevenue.map(val => val + (Math.random() - 0.5) * val * variance);
};

const generateUserData = () => {
  // Global anime viewer growth in millions
  const baseUsers = [45, 52, 58, 67, 49, 61, 72, 84, 91, 76, 68, 89];
  const variance = 0.12;
  return baseUsers.map(val => Math.floor(val + (Math.random() - 0.5) * val * variance));
};

export default function MockDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);

  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Global Anime Revenue ($M)",
        data: generateAnimatedData(),
        borderColor: "#f47521",
        backgroundColor: "rgba(244, 117, 33, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
      },
      {
        label: "Industry Target ($M)",
        data: [950, 1100, 1350, 1600, 1250, 1450, 1650, 1950, 2200, 1850, 1550, 2150],
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        borderWidth: 2,
        borderDash: [5, 5],
        fill: false,
      },
    ],
  };

  const userGrowthData = {
    labels: ["Q1 2024", "Q2 2024", "Q3 2024", "Q4 2024", "Q1 2025", "Q2 2025"],
    datasets: [
      {
        label: "Global Anime Viewers (M)",
        data: generateUserData().slice(0, 6),
        backgroundColor: "#f47521",
        borderColor: "#e46612",
        borderWidth: 1,
      },
      {
        label: "Premium Subscribers (M)",
        data: generateUserData().slice(6, 12).map(val => Math.floor(val * 0.35)),
        backgroundColor: "#10b981",
        borderColor: "#059669",
        borderWidth: 1,
      },
    ],
  };

  const conversionData = {
    labels: ["Simulcast", "Dubbed", "Movies"],
    datasets: [
      {
        data: [52.3, 31.2, 16.5],
        backgroundColor: ["#f47521", "#10b981", "#3b82f6"],
        borderColor: ["#e46612", "#059669", "#2563eb"],
        borderWidth: 2,
      },
    ],
  };

  const regionalData = {
    labels: ["Japan", "North America", "Europe", "Asia Pacific", "Latin America"],
    datasets: [
      {
        label: "Anime Consumption by Region (%)",
        data: [28.7, 24.1, 19.8, 18.2, 9.2],
        backgroundColor: [
          "#f47521",
          "#10b981", 
          "#3b82f6",
          "#8b5cf6",
          "#f59e0b",
        ],
        borderColor: "white",
        borderWidth: 2,
      },
    ],
  };

  useEffect(() => {
    // Add subtle animation on mount
    if (containerRef.current) {
      containerRef.current.style.opacity = "0";
      containerRef.current.style.transform = "translateY(10px)";
      
      setTimeout(() => {
        if (containerRef.current) {
          containerRef.current.style.transition = "all 0.6s ease-out";
          containerRef.current.style.opacity = "1";
          containerRef.current.style.transform = "translateY(0)";
        }
      }, 100);
    }
  }, []);

  return (
    <div ref={containerRef} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Dashboard Header */}
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[color:var(--brand-primary)] rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </div>
            <div>
                          <h3 className="text-sm font-semibold text-gray-900">Global State of Anime Dashboard</h3>
            <p className="text-xs text-gray-500">Industry insights & trends • Last updated: 2 min ago</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Live
            </span>
            <button className="text-gray-400 hover:text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="p-4 space-y-4">
        {/* Top KPIs Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: "Global Anime Fans", value: "5.2B", change: "+18.7%", positive: true },
            { label: "Industry Revenue", value: "$31.2B", change: "+24.1%", positive: true },
            { label: "Avg. Episode Length", value: "23.4 min", change: "+2.1%", positive: true },
            { label: "Content Discovery Rate", value: "87.3%", change: "+12.5%", positive: true },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
              <div className="text-xs text-gray-500 mb-1">{kpi.label}</div>
              <div className="flex items-end justify-between">
                <div className="text-lg font-semibold text-gray-900">{kpi.value}</div>
                <div className={`text-xs font-medium ${kpi.positive ? "text-green-600" : "text-red-600"}`}>
                  {kpi.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Global Anime Revenue */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Global Anime Industry Revenue</h4>
            <div className="h-48">
              <Line data={revenueData} options={chartOptions} />
            </div>
          </div>

          {/* Audience Growth */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Global Audience Growth</h4>
            <div className="h-48">
              <Bar data={userGrowthData} options={chartOptions} />
            </div>
          </div>

          {/* Content Preferences */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Content Type Preferences</h4>
            <div className="h-48 flex items-center justify-center">
              <div className="w-36 h-36">
                <Doughnut 
                  data={conversionData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: "bottom",
                        labels: {
                          font: { size: 10 },
                          color: "#374151",
                          padding: 8,
                        },
                      },
                    },
                  }} 
                />
              </div>
            </div>
          </div>

          {/* Regional Consumption */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Global Anime Consumption</h4>
            <div className="h-48 flex items-center justify-center">
              <div className="w-36 h-36">
                <Doughnut 
                  data={regionalData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: "bottom",
                        labels: {
                          font: { size: 9 },
                          color: "#374151",
                          padding: 6,
                        },
                      },
                    },
                  }} 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Global Anime Insights */}
        <div className="bg-gradient-to-r from-[color:var(--brand-primary)]/5 to-green-50 rounded-lg p-4 border border-gray-200">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Global Anime Industry Insights</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Top Genre Worldwide", views: "Action/Adventure", rating: "42.7% share" },
              { title: "Most Watched Series", views: "One Piece", rating: "2.1B episodes" },
              { title: "Fastest Growing Market", views: "Latin America", rating: "+67.3% YoY" },
            ].map((insight) => (
              <div key={insight.title} className="bg-white rounded-lg p-3 border border-gray-100">
                <div className="font-medium text-sm text-gray-900">{insight.title}</div>
                <div className="text-xs text-gray-500 mt-1">
                  {insight.views} • {insight.rating}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
