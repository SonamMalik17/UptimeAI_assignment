import React, { useEffect, useMemo, useRef } from 'react';
import * as echarts from 'echarts';

const ActivityOverview = ({ totals }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  const accentColor = '#39d353';

  const percentValues = useMemo(() => {
    const commits = totals?.commits || 0;
    const pullRequests = totals?.pullRequests || 0;
    const issues = totals?.issues || 0;
    const reviews = totals?.reviews || 0;
    const sum = commits + pullRequests + issues + reviews || 1;

    return {
      commitsPct: Math.round((commits / sum) * 100),
      pullRequestsPct: Math.round((pullRequests / sum) * 100),
      issuesPct: Math.round((issues / sum) * 100),
      reviewsPct: Math.round((reviews / sum) * 100)
    };
  }, [totals]);

  useEffect(() => {
    if (!chartRef.current) {
      return;
    }

    // Initialize chart
    if (chartInstance.current) {
      chartInstance.current.dispose();
    }
    chartInstance.current = echarts.init(chartRef.current);

    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#161b22',
        borderColor: '#30363d',
        textStyle: {
          color: '#c9d1d9'
        }
      },
      radar: {
        center: ['50%', '50%'],
        radius: '65%',
        startAngle: 90,
        splitNumber: 4,
        shape: 'polygon',
        axisName: {
          show: false
        },
        splitArea: {
          show: false
        },
        axisLine: {
          lineStyle: {
            color: '#30363d'
          }
        },
        splitLine: {
          lineStyle: {
            color: '#30363d'
          }
        },
        indicator: [
          { name: 'Commits', max: 100 },
          { name: 'Pull requests', max: 100 },
          { name: 'Issues', max: 100 },
          { name: 'Code review', max: 100 }
        ]
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: [percentValues.commitsPct, percentValues.pullRequestsPct, percentValues.issuesPct, percentValues.reviewsPct],
              name: 'Activity',
              areaStyle: {
                color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                  {
                    color: 'rgba(57, 211, 83, 0.25)',
                    offset: 0
                  },
                  {
                    color: 'rgba(57, 211, 83, 0.08)',
                    offset: 1
                  }
                ])
              },
              lineStyle: {
                color: accentColor,
                width: 2
              },
              itemStyle: {
                color: accentColor,
                borderColor: accentColor,
                borderWidth: 2
              }
            }
          ]
        }
      ]
    };

    chartInstance.current.setOption(option);

    // Handle window resize
    const handleResize = () => {
      if (chartInstance.current) {
        chartInstance.current.resize();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (chartInstance.current) {
        chartInstance.current.dispose();
      }
    };
  }, [percentValues]);

  return (
    <div className="activity-overview">
      <h3 className="activity-overview-title">Activity overview</h3>
      <div className="activity-overview-content">
        <div ref={chartRef} className="activity-overview-chart"></div>
        <div className="activity-overview-legend">
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: accentColor }}></span>
            <span className="legend-label">
              <strong>{percentValues.commitsPct}%</strong> Commits
            </span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: accentColor }}></span>
            <span className="legend-label">
              <strong>{percentValues.pullRequestsPct}%</strong> Pull requests
            </span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: accentColor }}></span>
            <span className="legend-label">
              <strong>{percentValues.reviewsPct}%</strong> Code review
            </span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: accentColor }}></span>
            <span className="legend-label">
              <strong>{percentValues.issuesPct}%</strong> Issues
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityOverview;
