// Type definitions for GitHub profile application

/**
 * @typedef {Object} IContributionDay
 * @property {string} date - Date in YYYY-MM-DD format
 * @property {number} count - Number of contributions on this day
 * @property {number} [level] - Contribution level (0-4)
 */

/**
 * @typedef {Object} IContributionData
 * @property {Object.<number|string, number>} total - Total contributions per year
 * @property {IContributionDay[]} contributions - Array of daily contributions
 */

/**
 * @typedef {Object} IGitHubUser
 * @property {string} login - GitHub username
 * @property {string} name - User's display name
 * @property {string} avatar_url - URL to user's avatar
 * @property {string} bio - User's bio
 * @property {number} public_repos - Number of public repositories
 * @property {number} followers - Number of followers
 * @property {number} following - Number of following
 * @property {string} location - User's location
 * @property {string} blog - User's blog/website URL
 * @property {string} twitter_username - Twitter username
 * @property {string} company - User's company
 */

export {};
