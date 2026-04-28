const API_BASE_URL = 'http://127.0.0.1:8000/api';

function getAuthToken() {
  return localStorage.getItem('access_token') || '';
}

async function fetchAPI(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(url, config);
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || `HTTP ${response.status}`);
  }
  return response.json();
}

// ---------- AUTH ----------
export const login = (credentials) =>
  fetchAPI('/token/', { method: 'POST', body: JSON.stringify(credentials) });

export const refreshToken = (refresh) =>
  fetchAPI('/token/refresh/', { method: 'POST', body: JSON.stringify({ refresh }) });

// ---------- ACCOUNTS ----------
export const getProfile = () => fetchAPI('/accounts/me/');
export const updateProfile = (data) =>
  fetchAPI('/accounts/me/', { method: 'PUT', body: JSON.stringify(data) });
export const getLearningPreferences = () => fetchAPI('/accounts/preferences/');
export const updateLearningPreferences = (data) =>
  fetchAPI('/accounts/preferences/', { method: 'PUT', body: JSON.stringify(data) });

// ---------- COURSES ----------
export const getCourses = () => fetchAPI('/courses/');
export const getCourse = (id) => fetchAPI(`/courses/${id}/`);
export const getLessons = async (courseId) => {
  const course = await fetchAPI(`/courses/${courseId}/`);
  return course.lessons || [];
};
export const getEnrollments = () => fetchAPI('/courses/enrollments/my/');
export const updateLessonProgress = (lessonId, data) =>
  fetchAPI(`/courses/progress/${lessonId}/`, { method: 'POST', body: JSON.stringify(data) });

// ---------- LEARNING PATHS ----------
export const getSkillTree = () => fetchAPI('/learning-paths/tree/');
export const updateNodeProgress = (nodeId, data) =>
  fetchAPI(`/learning-paths/progress/${nodeId}/`, { method: 'POST', body: JSON.stringify(data) });

// ---------- ASSIGNMENTS ----------
export const getAssignments = () => fetchAPI('/assignments/');
export const getCodingProblems = () => fetchAPI('/assignments/problems/');
export const runCode = (data) =>
  fetchAPI('/assignments/run/', { method: 'POST', body: JSON.stringify(data) });
export const getMySubmissions = () => fetchAPI('/assignments/submissions/my/');

// ---------- WALLET ----------
export const getWallet = () => fetchAPI('/wallet/');
export const getCredentials = () => fetchAPI('/wallet/credentials/');
export const getSkillPassport = () => fetchAPI('/wallet/skill-passport/');
export const getTransactions = () => fetchAPI('/wallet/transactions/');

// ---------- COMMUNITY ----------
export const getLeaderboard = (scope = 'global') =>
  fetchAPI(`/community/leaderboard/?scope=${scope}`);
export const getForumPosts = () => fetchAPI('/community/posts/');
export const upvotePost = (postId) =>
  fetchAPI(`/community/posts/${postId}/upvote/`, { method: 'POST' });
export const replyToPost = (postId, data) =>
  fetchAPI(`/community/posts/${postId}/reply/`, { method: 'POST', body: JSON.stringify(data) });

// ---------- DASHBOARD ----------
export const getNextUpItems = () => fetchAPI('/dashboard/next-up/');
export const getDailyStreak = () => fetchAPI('/dashboard/streak/');
export const getSkillRadar = () => fetchAPI('/dashboard/radar/');
export const getDashboardSummary = () => fetchAPI('/dashboard/summary/');

// ---------- MENTOR ----------
export const getChatSessions = () => fetchAPI('/mentor/sessions/');
export const getChatSession = (id) => fetchAPI(`/mentor/sessions/${id}/`);
export const sendChatMessage = (data) =>
  fetchAPI('/mentor/send/', { method: 'POST', body: JSON.stringify(data) });

export default fetchAPI;

