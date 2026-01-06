import React, { useState, useEffect } from 'react';

// Add global styles
const globalStyles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body, html {
    width: 100%;
    margin: 0;
    padding: 0;
  }
  
  #root {
    width: 100%;
  }
`;

const ReactRoadmap = () => {
  // Inject global styles
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = globalStyles;
    document.head.appendChild(styleElement);
    return () => document.head.removeChild(styleElement);
  }, []);
  const [completedTasks, setCompletedTasks] = useState(() => {
    const saved = localStorage.getItem('reactRoadmapProgress');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('reactRoadmapProgress', JSON.stringify(completedTasks));
  }, [completedTasks]);

  const toggleTask = (phaseId, taskId) => {
    const key = `${phaseId}-${taskId}`;
    setCompletedTasks(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const roadmapData = [
    {
      id: 'phase1',
      title: 'Phase 1: React Fundamentals',
      duration: '1-2 weeks',
      color: '#3b82f6',
      tasks: [
        { id: 1, text: 'Set up development environment (Node.js, npm, Vite)' },
        { id: 2, text: 'Understand JSX syntax and how it differs from HTML' },
        { id: 3, text: 'Create your first functional component' },
        { id: 4, text: 'Learn how to nest components' },
        { id: 5, text: 'Understand props and pass data between components' },
        { id: 6, text: 'Practice creating reusable components (Button, Card, Header)' },
        { id: 7, text: 'Learn conditional rendering (ternary, &&)' },
        { id: 8, text: 'Learn list rendering with .map() and keys' },
        { id: 9, text: 'Learn the useState hook' },
        { id: 10, text: 'Build a counter app' },
        { id: 11, text: 'Build a toggle switch component' },
        { id: 12, text: 'Handle form inputs with controlled components' }
      ]
    },
    {
      id: 'phase2',
      title: 'Phase 2: Essential Hooks & Effects',
      duration: '1 week',
      color: '#22c55e',
      tasks: [
        { id: 1, text: 'Learn the useEffect hook and its purpose' },
        { id: 2, text: 'Understand the dependency array' },
        { id: 3, text: 'Fetch data from an API using useEffect' },
        { id: 4, text: 'Handle loading and error states' },
        { id: 5, text: 'Learn cleanup functions in useEffect' },
        { id: 6, text: 'Learn useRef for accessing DOM elements' }
      ]
    },
    {
      id: 'phase3',
      title: 'Phase 3: Building Real Features',
      duration: '2-3 weeks',
      color: '#a855f7',
      tasks: [
        { id: 1, text: 'Install and set up React Router' },
        { id: 2, text: 'Create multiple pages/routes' },
        { id: 3, text: 'Implement navigation with Link and NavLink' },
        { id: 4, text: 'Learn URL parameters and useParams' },
        { id: 5, text: 'Build a contact form with validation' },
        { id: 6, text: 'Handle multiple input types' },
        { id: 7, text: 'Create a search/filter feature' },
        { id: 8, text: 'Build a modal/popup component' },
        { id: 9, text: 'Create a dropdown menu' },
        { id: 10, text: 'Build an image gallery or carousel' },
        { id: 11, text: 'Build a responsive navigation bar' }
      ]
    },
    {
      id: 'phase4',
      title: 'Phase 4: Styling & Polish',
      duration: '1 week',
      color: '#ec4899',
      tasks: [
        { id: 1, text: 'Choose and install Tailwind CSS or styled-components' },
        { id: 2, text: 'Configure your styling tool' },
        { id: 3, text: 'Style all previous projects consistently' },
        { id: 4, text: 'Learn responsive design in React' },
        { id: 5, text: 'Add hover effects and transitions' },
        { id: 6, text: 'Create cohesive color scheme and typography' }
      ]
    },
    {
      id: 'phase5',
      title: 'Phase 5: State Management & Performance',
      duration: '1 week',
      color: '#f97316',
      tasks: [
        { id: 1, text: 'Understand when you need global state' },
        { id: 2, text: 'Learn the useContext hook' },
        { id: 3, text: 'Create a Context Provider' },
        { id: 4, text: 'Share data across components without prop drilling' },
        { id: 5, text: 'Learn basic performance optimization' },
        { id: 6, text: 'Understand React.memo and when to use it' }
      ]
    },
    {
      id: 'projects',
      title: 'Project Milestones',
      duration: 'Throughout',
      color: '#eab308',
      tasks: [
        { id: 1, text: '✅ Todo App: Add/delete/edit, mark complete, filter, localStorage' },
        { id: 2, text: '🌤️ Weather App: Fetch API data, search cities, display forecast' },
        { id: 3, text: '📝 Simple Blog: Routes, post list, individual posts, search' },
        { id: 4, text: '💼 Portfolio Website: Home, projects, about, contact form' }
      ]
    }
  ];

  const totalTasks = roadmapData.reduce((sum, phase) => sum + phase.tasks.length, 0);
  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progress = Math.round((completedCount / totalTasks) * 100);

  const getPhaseProgress = (phaseId, tasksCount) => {
    let completed = 0;
    for (let i = 1; i <= tasksCount; i++) {
      if (completedTasks[`${phaseId}-${i}`]) completed++;
    }
    return Math.round((completed / tasksCount) * 100);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1f2937 0%, #111827 50%, #1f2937 100%)',
      color: 'white',
      padding: '32px 16px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      width: '100%',
      boxSizing: 'border-box'
    },
    maxWidth: {
      maxWidth: '1400px',
      width: '100%',
      margin: '0 auto',
      padding: '0 16px',
      boxSizing: 'border-box'
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '48px',
      fontWeight: 'bold',
      marginBottom: '16px',
      background: 'linear-gradient(90deg, #60a5fa 0%, #a78bfa 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    subtitle: {
      color: '#9ca3af',
      fontSize: '18px'
    },
    progressCard: {
      background: '#1f2937',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '32px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      border: '1px solid #374151'
    },
    progressHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '16px',
      flexWrap: 'wrap',
      gap: '16px'
    },
    progressInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    progressTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      margin: 0
    },
    progressText: {
      color: '#9ca3af',
      margin: 0
    },
    progressPercentage: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#22c55e'
    },
    progressBarBg: {
      width: '100%',
      height: '16px',
      background: '#374151',
      borderRadius: '999px',
      overflow: 'hidden'
    },
    progressBarFill: {
      height: '100%',
      background: 'linear-gradient(90deg, #22c55e 0%, #3b82f6 100%)',
      borderRadius: '999px',
      transition: 'width 0.5s ease'
    },
    phaseCard: {
      background: '#1f2937',
      borderRadius: '16px',
      padding: '24px',
      marginBottom: '24px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
      border: '1px solid #374151',
      transition: 'border-color 0.3s'
    },
    phaseHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '16px'
    },
    phaseInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    phaseDot: {
      width: '12px',
      height: '12px',
      borderRadius: '50%'
    },
    phaseTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      margin: 0
    },
    phaseDuration: {
      color: '#9ca3af',
      fontSize: '14px',
      margin: 0
    },
    phaseProgressBar: {
      marginBottom: '16px'
    },
    phaseProgressHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '14px',
      marginBottom: '4px'
    },
    task: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      padding: '12px',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'all 0.3s',
      marginBottom: '8px'
    },
    taskUncompleted: {
      background: 'rgba(55, 65, 81, 0.3)'
    },
    taskCompleted: {
      background: 'rgba(55, 65, 81, 0.5)',
      opacity: 0.75
    },
    checkIcon: {
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      border: '2px solid',
      flexShrink: 0,
      marginTop: '2px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    tipsCard: {
      background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.5) 0%, rgba(88, 28, 135, 0.5) 100%)',
      borderRadius: '16px',
      padding: '24px',
      marginTop: '32px',
      border: '1px solid rgba(59, 130, 246, 0.5)'
    },
    tipsList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      color: '#d1d5db'
    },
    tipsItem: {
      marginBottom: '8px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>React.js Learning Roadmap</h1>
          <p style={styles.subtitle}>Track your progress and master React step by step</p>
        </div>

        {/* Progress Overview */}
        <div style={styles.progressCard}>
          <div style={styles.progressHeader}>
            <div style={styles.progressInfo}>
              <span style={{ fontSize: '32px' }}>📈</span>
              <div>
                <h2 style={styles.progressTitle}>Overall Progress</h2>
                <p style={styles.progressText}>{completedCount} of {totalTasks} tasks completed</p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={styles.progressPercentage}>{progress}%</div>
            </div>
          </div>
          <div style={styles.progressBarBg}>
            <div style={{ ...styles.progressBarFill, width: `${progress}%` }} />
          </div>
        </div>

        {/* Phases */}
        <div>
          {roadmapData.map((phase) => {
            const phaseProgress = getPhaseProgress(phase.id, phase.tasks.length);
            const isCompleted = phaseProgress === 100;

            return (
              <div 
                key={phase.id} 
                style={styles.phaseCard}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#4b5563'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#374151'}
              >
                <div style={styles.phaseHeader}>
                  <div style={styles.phaseInfo}>
                    <div style={{ ...styles.phaseDot, background: phase.color }} />
                    <div>
                      <h3 style={styles.phaseTitle}>{phase.title}</h3>
                      <p style={styles.phaseDuration}>{phase.duration}</p>
                    </div>
                  </div>
                  {isCompleted && <span style={{ fontSize: '28px' }}>🏆</span>}
                </div>

                {/* Phase Progress Bar */}
                <div style={styles.phaseProgressBar}>
                  <div style={styles.phaseProgressHeader}>
                    <span style={{ color: '#9ca3af' }}>Progress</span>
                    <span style={{ color: '#d1d5db', fontWeight: '600' }}>{phaseProgress}%</span>
                  </div>
                  <div style={styles.progressBarBg}>
                    <div style={{ ...styles.progressBarFill, width: `${phaseProgress}%`, background: phase.color }} />
                  </div>
                </div>

                {/* Tasks */}
                <div>
                  {phase.tasks.map((task) => {
                    const isTaskCompleted = completedTasks[`${phase.id}-${task.id}`];
                    return (
                      <div
                        key={task.id}
                        onClick={() => toggleTask(phase.id, task.id)}
                        style={{
                          ...styles.task,
                          ...(isTaskCompleted ? styles.taskCompleted : styles.taskUncompleted)
                        }}
                        onMouseEnter={(e) => {
                          if (!isTaskCompleted) {
                            e.currentTarget.style.background = 'rgba(55, 65, 81, 0.5)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isTaskCompleted) {
                            e.currentTarget.style.background = 'rgba(55, 65, 81, 0.3)';
                          }
                        }}
                      >
                        <div style={{
                          ...styles.checkIcon,
                          borderColor: isTaskCompleted ? '#22c55e' : '#6b7280',
                          background: isTaskCompleted ? '#22c55e' : 'transparent'
                        }}>
                          {isTaskCompleted && <span style={{ color: 'white', fontSize: '14px' }}>✓</span>}
                        </div>
                        <span style={{
                          textDecoration: isTaskCompleted ? 'line-through' : 'none',
                          color: isTaskCompleted ? '#9ca3af' : '#e5e7eb'
                        }}>
                          {task.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tips Section */}
        <div style={styles.tipsCard}>
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            💡 Tips for Success
          </h3>
          <ul style={styles.tipsList}>
            <li style={styles.tipsItem}>• Code every day, even if just 30 minutes</li>
            <li style={styles.tipsItem}>• Build projects from scratch, don't just follow tutorials</li>
            <li style={styles.tipsItem}>• Your C/C++ experience helps - React is just functions and logic</li>
            <li style={styles.tipsItem}>• Use console.log() to understand data flow</li>
            <li style={styles.tipsItem}>• Focus on functionality first, perfection later</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReactRoadmap;