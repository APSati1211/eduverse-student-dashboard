import React, { useState, useEffect } from 'react';
import { DASHBOARD_URLS } from '../config';

const GlobalNav = () => {
  const [userRole, setUserRole] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('eduverse_user') || '{}');
    setUserRole(user.role || '');
  }, []);

  const dashboards = [
    { key: 'WEBSITE', label: '🌐 Main Website', url: DASHBOARD_URLS.WEBSITE, roles: ['all'] },
    { key: 'SUPER_ADMIN', label: '🛡️ Super Admin', url: DASHBOARD_URLS.SUPER_ADMIN, roles: ['super_admin'] },
    { key: 'ORGANIZATION', label: '🏢 Organization', url: DASHBOARD_URLS.ORGANIZATION, roles: ['org_admin', 'super_admin'] },
    { key: 'DEPT_HEAD', label: '📊 Dept Head', url: DASHBOARD_URLS.DEPT_HEAD, roles: ['dept_head', 'org_admin', 'super_admin'] },
    { key: 'FACULTY', label: '👨‍🏫 Faculty', url: DASHBOARD_URLS.FACULTY, roles: ['faculty', 'dept_head', 'org_admin', 'super_admin'] },
    { key: 'STUDENT', label: '🎓 Student', url: DASHBOARD_URLS.STUDENT, roles: ['student', 'all'] },
  ];

  const visibleDashboards = dashboards.filter(d => 
    d.roles.includes('all') || d.roles.includes(userRole)
  );

  const navigateTo = (url) => {
    const token = localStorage.getItem('access_token');
    const user = JSON.parse(localStorage.getItem('eduverse_user') || '{}');
    
    // Pass token and user info via query params for seamless switching
    const separator = url.includes('?') ? '&' : '?';
    const redirectUrl = token 
      ? `${url}${separator}access_token=${token}&role=${user.role || ''}`
      : url;
    
    window.open(redirectUrl, '_blank');
  };

  return (
    <div style={styles.container}>
      <div style={styles.brand} onClick={() => window.location.href = DASHBOARD_URLS.WEBSITE}>
        🚀 EduVerse
      </div>
      <div style={styles.nav}>
        <button style={styles.toggle} onClick={() => setIsOpen(!isOpen)}>
          🧭 Dashboards {isOpen ? '▲' : '▼'}
        </button>
        {isOpen && (
          <div style={styles.dropdown}>
            {visibleDashboards.map(d => (
              <div key={d.key} style={styles.item} onClick={() => navigateTo(d.url)}>
                {d.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: '#1a1a2e',
    color: '#fff',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
  },
  brand: {
    fontSize: '20px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  nav: {
    position: 'relative',
  },
  toggle: {
    backgroundColor: '#16213e',
    color: '#fff',
    border: '1px solid #0f3460',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  dropdown: {
    position: 'absolute',
    right: 0,
    top: '45px',
    backgroundColor: '#16213e',
    border: '1px solid #0f3460',
    borderRadius: '8px',
    minWidth: '200px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
  },
  item: {
    padding: '12px 16px',
    cursor: 'pointer',
    borderBottom: '1px solid #0f3460',
    fontSize: '14px',
    transition: 'background 0.2s',
  },
};

export default GlobalNav;

