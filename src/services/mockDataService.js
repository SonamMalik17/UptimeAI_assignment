export const mockDataService = {
  getPopularRepositories: () => {
    return [
      {
        id: 1,
        name: 'Complete-Python-3-Bootcamp',
        full_name: 'shreeramk/Complete-Python-3-Bootcamp',
        description: 'Course Files for Complete Python 3 Bootcamp Course on Udemy',
        html_url: 'https://github.com/shreeramk/Complete-Python-3-Bootcamp',
        fork: true,
        stargazers_count: 0,
        language: 'Jupyter Notebook',
        visibility: 'Public',
        private: false,
        forks_count: 0,
        open_issues_count: 0,
        updated_at: '2024-01-15T10:30:00Z',
        created_at: '2023-01-10T08:00:00Z',
        parent: {
          full_name: 'Pierian-Data/Complete-Python-3-Bootcamp',
          html_url: 'https://github.com/Pierian-Data/Complete-Python-3-Bootcamp'
        }
      },
      {
        id: 2,
        name: 'flutter_login_ui',
        full_name: 'shreeramk/flutter_login_ui',
        description: 'https://youtu.be/8u3Ks_Tb444',
        html_url: 'https://github.com/shreeramk/flutter_login_ui',
        fork: true,
        stargazers_count: 0,
        language: 'Dart',
        visibility: 'Public',
        private: false,
        forks_count: 0,
        open_issues_count: 0,
        updated_at: '2024-02-20T14:45:00Z',
        created_at: '2023-02-15T09:30:00Z',
        parent: {
          full_name: 'Marcusbalbi/flutter_login_ui',
          html_url: 'https://github.com/Marcusbalbi/flutter_login_ui'
        }
      },
      {
        id: 3,
        name: 'gitignore',
        full_name: 'shreeramk/gitignore',
        description: 'A collection of useful .gitignore templates',
        html_url: 'https://github.com/shreeramk/gitignore',
        fork: true,
        stargazers_count: 0,
        language: '',
        visibility: 'Public',
        private: false,
        forks_count: 0,
        open_issues_count: 0,
        updated_at: '2024-03-10T16:20:00Z',
        created_at: '2023-03-05T11:15:00Z',
        parent: {
          full_name: 'github/gitignore',
          html_url: 'https://github.com/github/gitignore'
        }
      },
      {
        id: 4,
        name: 'node-opcua-logger',
        full_name: 'shreeramk/node-opcua-logger',
        description: 'An OPC UA Client for logging data to InfluxDB',
        html_url: 'https://github.com/shreeramk/node-opcua-logger',
        fork: true,
        stargazers_count: 0,
        language: 'JavaScript',
        visibility: 'Public',
        private: false,
        forks_count: 0,
        open_issues_count: 0,
        updated_at: '2024-04-05T12:00:00Z',
        created_at: '2023-04-01T10:00:00Z',
        parent: {
          full_name: 'coussej/node-opcua-logger',
          html_url: 'https://github.com/coussej/node-opcua-logger'
        }
      },
      {
        id: 5,
        name: 'kafkajs',
        full_name: 'shreeramk/kafkajs',
        description: 'A modern Apache Kafka client for node.js',
        html_url: 'https://github.com/shreeramk/kafkajs',
        fork: true,
        stargazers_count: 0,
        language: 'JavaScript',
        visibility: 'Public',
        private: false,
        forks_count: 0,
        open_issues_count: 0,
        updated_at: '2024-05-12T09:30:00Z',
        created_at: '2023-05-08T08:45:00Z',
        parent: {
          full_name: 'tulios/kafkajs',
          html_url: 'https://github.com/tulios/kafkajs'
        }
      },
      {
        id: 6,
        name: 'node-opcua-1',
        full_name: 'shreeramk/node-opcua-1',
        description: 'an implementation of a OPC UA stack fully written in javascript and nodejs',
        html_url: 'https://github.com/shreeramk/node-opcua-1',
        fork: true,
        stargazers_count: 0,
        language: 'TypeScript',
        visibility: 'Public',
        private: false,
        forks_count: 0,
        open_issues_count: 0,
        updated_at: '2024-06-18T15:10:00Z',
        created_at: '2023-06-12T14:20:00Z',
        parent: {
          full_name: 'node-opcua/node-opcua',
          html_url: 'https://github.com/node-opcua/node-opcua'
        }
      }
    ];
  },

  getAchievements: () => {
    return [
      { name: 'Achievement 1', icon: '🏆', description: 'Quickdraw' },
      { name: 'Achievement 2', icon: '🌟', description: 'Pull Shark' },
      { name: 'Achievement 3', icon: '⭐', description: 'YOLO x4' }
    ];
  },

  getOrganizations: () => {
    return [
      { name: 'UptimeAI', url: 'https://github.com/uptimeai', avatar: '' }
    ];
  }
};
