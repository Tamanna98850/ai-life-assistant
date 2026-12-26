const tasks = [
  { id: 1, title: 'Review project roadmap', completed: true, priority: 'High', quick: true },
  { id: 2, title: 'Prepare Friday presentation', completed: false, priority: 'High', quick: true },
  { id: 3, title: 'Read two chapters', completed: true, priority: 'Medium', quick: true },
  { id: 4, title: 'Plan weekly goals', completed: false, priority: 'Medium', quick: true },
  { id: 5, title: 'Clear inbox', completed: true, priority: 'Low', quick: true },
  { id: 6, title: 'Update portfolio', completed: false, priority: 'Medium', quick: false },
  { id: 7, title: 'Review expense report', completed: true, priority: 'Low', quick: false },
  { id: 8, title: 'Book dentist appointment', completed: false, priority: 'High', quick: false },
  { id: 9, title: 'Write meeting notes', completed: true, priority: 'Medium', quick: false },
  { id: 10, title: 'Organize study files', completed: false, priority: 'Low', quick: false },
  { id: 11, title: 'Plan weekend trip', completed: true, priority: 'Medium', quick: false },
  { id: 12, title: 'Reply to design feedback', completed: false, priority: 'High', quick: false }
];

const schedule = [
  { time: '08:00', title: 'Morning routine and plan', meta: 'Personal · 30 min', category: 'personal' },
  { time: '09:30', title: 'Team stand-up', meta: 'Work · Zoom', category: 'work' },
  { time: '11:00', title: 'Deep work: project proposal', meta: 'Study · Focus block', category: 'study' },
  { time: '13:30', title: 'Lunch and reset', meta: 'Personal · Café', category: 'personal' },
  { time: '15:00', title: 'Client follow-up', meta: 'Work · Call', category: 'work' },
  { time: '18:00', title: 'Evening walk', meta: 'Health · 30 min', category: 'health' }
];

const scheduleLabels = {
  work: 'Work',
  study: 'Study',
  personal: 'Personal',
  health: 'Health'
};

const viewMeta = {
  'ai-assistant': {
    page: 'AI Assistant',
    sub: 'Assistant',
    title: 'AI Assistant',
    description: 'A calm AI companion for everyday planning. This is a frontend demo with sample responses.',
    features: [
      { title: 'Natural language planning', text: 'Describe your day in plain language and receive a clear, realistic plan.' },
      { title: 'Focused answers', text: 'Ask quick questions without leaving your workflow, with clear next steps.' },
      { title: 'Intent-first drafts', text: 'Turn ideas into notes, messages, and task descriptions you can refine.' }
    ],
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z"/><path d="M18.5 15.8l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/><path d="M5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/></svg>',
    visual: '',
    previewIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z"/><path d="M18.5 15.8l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/></svg>',
    previewText: 'A conversational assistant will help you plan, prioritize, and move forward without the busywork.'
  },
  tasks: {
    page: 'Tasks',
    sub: 'Task manager',
    title: 'Task Manager',
    description: 'Add, organize, prioritize, and track your tasks. Your list is saved in your browser. Tasks stay separate from the dashboard quick tasks.',
    features: [
      { title: 'Smart priorities', text: 'Let the important work surface first so your attention goes where it counts.' },
      { title: 'Focus sessions', text: 'Pair tasks with short, focused work blocks and a calmer sense of progress.' },
      { title: 'Gentle reminders', text: 'Receive helpful nudges without turning your day into a wall of alerts.' }
    ],
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m8 12 3 3 5-6"/></svg>',
    visual: 'cyan',
    previewIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/></svg>',
    previewText: 'A complete task list with priorities, progress, and lightweight focus tools.'
  },
  'study-planner': {
    page: 'Study Planner',
    sub: 'Study',
    title: 'Study plans that fit real life',
    description: 'Balance coursework, revision, and rest with a planner that adapts to your week. Study planning features are coming soon.',
    features: [
      { title: 'Weekly goals', text: 'Set a few meaningful targets and turn them into manageable study sessions.' },
      { title: 'Deep-work blocks', text: 'Protect focused time for hard material and build in genuine recovery.' },
      { title: 'Progress tracking', text: 'See what you have covered without letting metrics take over your learning.' }
    ],
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/><path d="M9.5 6h6"/></svg>',
    visual: 'amber',
    previewIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/></svg>',
    previewText: 'A weekly study planner with subject blocks, deadlines, and realistic pacing.'
  },
  notes: {
    page: 'Notes',
    sub: 'Notes',
    title: 'A quiet place for your ideas',
    description: 'Capture thoughts, organize references, and return to what matters. Note-taking tools are on the roadmap.',
    features: [
      { title: 'Quick capture', text: 'Jot an idea the moment it appears, then give it structure later.' },
      { title: 'Organized collections', text: 'Keep related notes together so the right page is always easy to find.' },
      { title: 'Fast retrieval', text: 'Return to a thought, reference, or plan without digging through folders.' }
    ],
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8 13h8M8 17h5"/></svg>',
    visual: '',
    previewIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8 13h8M8 17h5"/></svg>',
    previewText: 'A simple notes workspace with quick capture and clean, readable pages.'
  },
  'habit-tracker': {
    page: 'Habit Tracker',
    sub: 'Habits',
    title: 'Small habits, visible progress',
    description: 'Track daily and weekly habits, monitor today\'s completion, and build streaks. Your habits and history are saved in your browser.',
    features: [
      { title: 'Daily streaks', text: 'Celebrate consistency in a way that feels encouraging, not punishing.' },
      { title: 'Mood check-ins', text: 'Notice how your habits connect your energy, focus, and wellbeing.' },
      { title: 'Smart nudges', text: 'Get a helpful reminder at the right time, with an easy way to adjust.' }
    ],
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    visual: '',
    previewIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l2.5-6 4 12 2.5-6h5"/></svg>',
    previewText: 'A habit dashboard with daily check-ins, streaks, and encouraging progress.'
  },
  calendar: {
    page: 'Calendar',
    sub: 'Calendar',
    title: 'Your schedule, in one calm view',
    description: 'Navigate months, select a day, and schedule personal, study, or work events. Your events are saved in your browser.',
    features: [
      { title: 'Unified schedule', text: 'Bring tasks, study sessions, and personal plans into one clear view.' },
      { title: 'Time blocking', text: 'Protect focus time and give your day a sensible shape.' },
      { title: 'Upcoming reminders', text: 'Know what is next without digging through scattered notes.' }
    ],
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    visual: 'cyan',
    previewIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    previewText: 'A monthly and weekly calendar view with events, tasks, and planned focus time.'
  }
};

const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const menuToggle = document.getElementById('menuToggle');
const sidebarClose = document.getElementById('sidebarClose');
const quickTaskList = document.getElementById('quickTaskList');
const quickTaskForm = document.getElementById('quickTaskForm');
const quickTaskInput = document.getElementById('quickTaskInput');
const quickTaskSummary = document.getElementById('quickTaskSummary');
const quickTaskCount = document.getElementById('quickTaskCount');
const formMessage = document.getElementById('formMessage');
const toast = document.getElementById('toast');
const footer = document.querySelector('.footer');

let nextTaskId = 13;
let toastTimer;
let formMessageTimer;
let currentView = null;
let chatMessages = [];
let typingTimer;
let taskManagerTasks = [];
let taskManagerId = 1;
let taskFilter = 'all';
let editingTaskId = null;
let studySessions = [];
let studySessionId = 1;
let studyFilter = 'all';
let editingStudyId = null;
let notes = [];
let noteId = 1;
let noteSearch = '';
let editingNoteId = null;
let noteFormOpen = false;
let habits = [];
let habitId = 1;
let editingHabitId = null;
let calendarEvents = [];
let calendarViewDate = null;
let selectedDate = null;
let editingEventId = null;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
  document.getElementById('totalTasks').textContent = String(total);
  document.getElementById('completedTasks').textContent = String(completed);
  document.getElementById('completionRate').textContent = `${rate}%`;
  document.getElementById('completionBar').style.width = `${rate}%`;
}

function updateQuickSummary() {
  const quickTasks = tasks.filter((task) => task.quick);
  const completed = quickTasks.filter((task) => task.completed).length;
  quickTaskSummary.textContent = `${completed} of ${quickTasks.length} complete`;
  quickTaskCount.textContent = String(quickTasks.length);
}

function renderQuickTasks() {
  quickTaskList.innerHTML = tasks
    .filter((task) => task.quick)
    .map((task) => {
      const priority = task.priority.toLowerCase();
      return `
        <li class="quick-task${task.completed ? ' is-complete' : ''}" data-id="${task.id}">
          <label class="task-check">
            <input type="checkbox" data-id="${task.id}"${task.completed ? ' checked' : ''}>
            <span class="checkbox" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>
            </span>
            <span class="task-text">
              <span class="task-title">${escapeHTML(task.title)}</span>
              <span class="priority ${priority}">${task.priority}</span>
            </span>
          </label>
        </li>
      `;
    })
    .join('');
  updateQuickSummary();
}

function renderSchedule() {
  document.getElementById('scheduleList').innerHTML = schedule
    .map((item) => `
      <div class="schedule-item is-${item.category}">
        <span class="schedule-time">${item.time}</span>
        <span class="schedule-marker"><span class="schedule-dot"></span></span>
        <div class="schedule-content">
          <strong>${escapeHTML(item.title)}</strong>
          <span>${escapeHTML(item.meta)}</span>
        </div>
        <span class="schedule-tag tag-${item.category}">${scheduleLabels[item.category]}</span>
      </div>
    `)
    .join('');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function showFormError(message) {
  formMessage.textContent = message;
  formMessage.classList.add('is-error');
  window.clearTimeout(formMessageTimer);
  formMessageTimer = window.setTimeout(() => {
    formMessage.textContent = '';
    formMessage.classList.remove('is-error');
  }, 3200);
}

function clearFormMessage() {
  formMessage.textContent = '';
  formMessage.classList.remove('is-error');
  window.clearTimeout(formMessageTimer);
}

function openSidebar() {
  sidebar.classList.add('open');
  overlay.classList.add('open');
  document.body.classList.add('sidebar-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  sidebarClose.focus();
}

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
  document.body.classList.remove('sidebar-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

function createPlaceholderView(key, meta) {
  const section = document.createElement('section');
  section.className = 'view';
  section.id = `view-${key}`;
  section.setAttribute('aria-labelledby', `${key}-title`);
  section.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow"><span class="badge-soon">Coming soon</span></p>
        <h1 id="${key}-title">${meta.title}</h1>
        <p>${meta.description}</p>
      </div>
      <div class="page-visual ${meta.visual}" aria-hidden="true">${meta.icon}</div>
    </div>
    <div class="placeholder-grid">
      <section class="card roadmap-card" aria-labelledby="${key}-roadmap-title">
        <div class="card-header">
          <div>
            <h2 id="${key}-roadmap-title">What's next</h2>
            <p class="card-subtitle">Thoughtful features, built one step at a time.</p>
          </div>
        </div>
        <ol class="roadmap-list">
          ${meta.features
            .map(
              (feature, index) => `
                <li class="roadmap-item">
                  <span class="roadmap-num">0${index + 1}</span>
                  <div>
                    <h3>${feature.title}</h3>
                    <p>${feature.text}</p>
                  </div>
                </li>
              `
            )
            .join('')}
        </ol>
      </section>
      <aside class="card preview-card" aria-labelledby="${key}-preview-title">
        <div class="preview-icon">${meta.previewIcon}</div>
        <h2 id="${key}-preview-title">Preview</h2>
        <p>${meta.previewText}</p>
        <div class="preview-lines" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="preview-foot">
          <span>Local demo</span>
          <span>No API key</span>
        </div>
      </aside>
    </div>
  `;
  footer.before(section);
}

function createChatView(key, meta) {
  const section = document.createElement('section');
  section.className = 'view';
  section.id = `view-${key}`;
  section.setAttribute('aria-labelledby', `${key}-title`);
  section.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow"><span class="badge-soon">Demo</span></p>
        <h1 id="${key}-title">${meta.title}</h1>
        <p>${meta.description}</p>
      </div>
      <div class="page-visual ${meta.visual}" aria-hidden="true">${meta.icon}</div>
    </div>
    <div class="chat-card card">
      <div class="chat-header">
        <div class="chat-identity">
          <div class="chat-avatar" aria-hidden="true">AI</div>
          <div>
            <strong>AI Life Assistant</strong>
            <span>Online · Demo mode</span>
          </div>
        </div>
        <button class="text-button" id="clearChatButton" type="button">Clear Chat</button>
      </div>
      <div class="chat-messages" id="chatMessages" role="log" aria-live="polite"></div>
      <form class="chat-input-bar" id="chatForm">
        <label class="sr-only" for="chatInput">Message</label>
        <input id="chatInput" type="text" placeholder="Type a message..." maxlength="500" autocomplete="off">
        <button class="chat-send" id="chatSend" type="submit" aria-label="Send message">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </button>
      </form>
    </div>
  `;
  footer.before(section);
}

function createTaskView(key, meta) {
  const section = document.createElement('section');
  section.className = 'view';
  section.id = `view-${key}`;
  section.setAttribute('aria-labelledby', `${key}-title`);
  section.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow"><span class="badge-soon">Live</span></p>
        <h1 id="${key}-title">${meta.title}</h1>
        <p>${meta.description}</p>
      </div>
      <div class="page-visual ${meta.visual}" aria-hidden="true">${meta.icon}</div>
    </div>
    <section class="card task-card" aria-labelledby="taskManagerTitle">
      <h2 id="taskManagerTitle" class="sr-only">Task Manager</h2>
      <div class="task-stats">
        <div class="task-stat">
          <span>Total Tasks</span>
          <strong id="taskTotal">0</strong>
        </div>
        <div class="task-stat">
          <span>Completed</span>
          <strong id="taskCompleted">0</strong>
        </div>
        <div class="task-stat">
          <span>Pending</span>
          <strong id="taskPending">0</strong>
        </div>
      </div>
      <form class="task-form" id="taskForm">
        <label class="sr-only" for="taskInput">Task name</label>
        <input id="taskInput" type="text" placeholder="What needs to be done?" maxlength="120" autocomplete="off">
        <label class="sr-only" for="taskCategory">Category</label>
        <select id="taskCategory">
          <option value="Personal">Personal</option>
          <option value="Study">Study</option>
          <option value="Work">Work</option>
        </select>
        <label class="sr-only" for="taskPriority">Priority</label>
        <select id="taskPriority">
          <option value="Low">Low</option>
          <option value="Medium" selected>Medium</option>
          <option value="High">High</option>
        </select>
        <button class="task-add-button" type="submit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          Add Task
        </button>
      </form>
      <p class="task-form-message" id="taskFormMessage" role="status"></p>
      <div class="task-toolbar">
        <div class="task-filters" id="taskFilters" role="group" aria-label="Filter tasks">
          <button class="filter-btn active" type="button" data-filter="all">All</button>
          <button class="filter-btn" type="button" data-filter="active">Active</button>
          <button class="filter-btn" type="button" data-filter="completed">Completed</button>
        </div>
      </div>
      <ul class="task-list" id="taskList"></ul>
      <p class="task-empty" id="taskEmpty">No tasks yet. Add your first task above.</p>
    </section>
  `;
  footer.before(section);
}

function createStudyView(key, meta) {
  const section = document.createElement('section');
  section.className = 'view';
  section.id = `view-${key}`;
  section.setAttribute('aria-labelledby', `${key}-title`);
  section.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow"><span class="badge-soon">Live</span></p>
        <h1 id="${key}-title">${meta.title}</h1>
        <p>${meta.description}</p>
      </div>
      <div class="page-visual ${meta.visual}" aria-hidden="true">${meta.icon}</div>
    </div>
    <section class="card study-card" aria-labelledby="studyPlannerTitle">
      <h2 id="studyPlannerTitle" class="sr-only">Study Planner</h2>
      <div class="study-stats">
        <div class="study-stat">
          <span>Total Sessions</span>
          <strong id="studyTotal">0</strong>
        </div>
        <div class="study-stat">
          <span>Completed</span>
          <strong id="studyCompleted">0</strong>
        </div>
        <div class="study-stat">
          <span>Upcoming</span>
          <strong id="studyUpcoming">0</strong>
        </div>
      </div>
      <form class="study-form" id="studyForm">
        <div class="study-field">
          <label for="studySubject">Subject</label>
          <input id="studySubject" type="text" placeholder="e.g. Mathematics" maxlength="60" autocomplete="off">
        </div>
        <div class="study-field study-field-wide">
          <label for="studyTopic">Topic or study task</label>
          <input id="studyTopic" type="text" placeholder="e.g. Algebra - chapter 4" maxlength="120" autocomplete="off">
        </div>
        <div class="study-field">
          <label for="studyDate">Study date</label>
          <input id="studyDate" type="date">
        </div>
        <div class="study-field">
          <label for="studyStart">Start time</label>
          <input id="studyStart" type="time">
        </div>
        <div class="study-field">
          <label for="studyEnd">End time</label>
          <input id="studyEnd" type="time">
        </div>
        <button class="study-add-button" type="submit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          Schedule Session
        </button>
      </form>
      <p class="study-form-message" id="studyFormMessage" role="status"></p>
      <div class="study-toolbar">
        <div class="study-filters" id="studyFilters" role="group" aria-label="Filter study sessions">
          <button class="filter-btn active" type="button" data-filter="all">All</button>
          <button class="filter-btn" type="button" data-filter="upcoming">Upcoming</button>
          <button class="filter-btn" type="button" data-filter="completed">Completed</button>
        </div>
      </div>
      <ul class="study-list" id="studyList"></ul>
      <p class="study-empty" id="studyEmpty">No study sessions yet. Schedule your first session above.</p>
    </section>
  `;
  footer.before(section);
}

function createNotesView(key, meta) {
  const section = document.createElement('section');
  section.className = 'view';
  section.id = `view-${key}`;
  section.setAttribute('aria-labelledby', `${key}-title`);
  section.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow"><span class="badge-soon">Live</span></p>
        <h1 id="${key}-title">${meta.title}</h1>
        <p>${meta.description}</p>
      </div>
      <div class="page-visual ${meta.visual}" aria-hidden="true">${meta.icon}</div>
    </div>
    <section class="card notes-card" aria-labelledby="notesManagerTitle">
      <h2 id="notesManagerTitle" class="sr-only">Notes Manager</h2>
      <div class="notes-toolbar">
        <button class="notes-add-button" id="createNoteButton" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          Create Note
        </button>
        <div class="notes-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <label class="sr-only" for="notesSearch">Search notes</label>
          <input id="notesSearch" type="search" placeholder="Search notes by title or description..." autocomplete="off">
        </div>
      </div>
      <form class="notes-form" id="notesForm" hidden>
        <div class="notes-field">
          <label for="noteTitle">Note title</label>
          <input id="noteTitle" type="text" placeholder="Enter a title" maxlength="80" autocomplete="off">
        </div>
        <div class="notes-field">
          <label for="noteCategory">Category</label>
          <select id="noteCategory">
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
            <option value="Work">Work</option>
          </select>
        </div>
        <div class="notes-field notes-field-wide">
          <label for="noteDescription">Description</label>
          <textarea id="noteDescription" rows="3" placeholder="Write your note..." maxlength="1000"></textarea>
        </div>
        <div class="notes-form-actions">
          <button class="notes-save" type="submit">Save Note</button>
          <button class="notes-cancel" id="cancelNoteButton" type="button">Cancel</button>
        </div>
      </form>
      <p class="notes-form-message" id="notesFormMessage" role="status"></p>
      <div class="notes-grid" id="notesGrid"></div>
      <p class="notes-empty" id="notesEmpty">No notes yet. Click Create Note to add your first note.</p>
    </section>
  `;
  footer.before(section);
}

function createHabitView(key, meta) {
  const section = document.createElement('section');
  section.className = 'view';
  section.id = `view-${key}`;
  section.setAttribute('aria-labelledby', `${key}-title`);
  section.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow"><span class="badge-soon">Live</span></p>
        <h1 id="${key}-title">${meta.title}</h1>
        <p>${meta.description}</p>
      </div>
      <div class="page-visual ${meta.visual}" aria-hidden="true">${meta.icon}</div>
    </div>
    <section class="card habit-card" aria-labelledby="habitTrackerTitle">
      <h2 id="habitTrackerTitle" class="sr-only">Habit Tracker</h2>
      <div class="habit-stats">
        <div class="habit-stat">
          <span>Completed Today</span>
          <strong id="habitCompletedToday">0</strong>
        </div>
        <div class="habit-stat">
          <span>Pending</span>
          <strong id="habitPending">0</strong>
        </div>
        <div class="habit-stat">
          <span>Completion</span>
          <strong id="habitPercent">0%</strong>
        </div>
      </div>
      <form class="habit-form" id="habitForm">
        <div class="habit-field">
          <label for="habitName">Habit name</label>
          <input id="habitName" type="text" placeholder="e.g. Drink water" maxlength="60" autocomplete="off">
        </div>
        <div class="habit-field">
          <label for="habitCategory">Category</label>
          <select id="habitCategory">
            <option value="Health">Health</option>
            <option value="Study">Study</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
          </select>
        </div>
        <div class="habit-field">
          <label for="habitFrequency">Frequency</label>
          <select id="habitFrequency">
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
          </select>
        </div>
        <button class="habit-add-button" type="submit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          Add Habit
        </button>
      </form>
      <p class="habit-form-message" id="habitFormMessage" role="status"></p>
      <div class="weekly-progress">
        <div class="weekly-header">
          <h3>Last 7 Days</h3>
          <span id="weeklyLabel"></span>
        </div>
        <div class="weekly-days" id="weeklyDays"></div>
      </div>
      <ul class="habit-list" id="habitList"></ul>
      <p class="habit-empty" id="habitEmpty">No habits yet. Add your first habit above.</p>
    </section>
  `;
  footer.before(section);
}

function createCalendarView(key, meta) {
  const section = document.createElement('section');
  section.className = 'view';
  section.id = `view-${key}`;
  section.setAttribute('aria-labelledby', `${key}-title`);
  section.innerHTML = `
    <div class="page-head">
      <div>
        <p class="eyebrow"><span class="badge-soon">Live</span></p>
        <h1 id="${key}-title">${meta.title}</h1>
        <p>${meta.description}</p>
      </div>
      <div class="page-visual ${meta.visual}" aria-hidden="true">${meta.icon}</div>
    </div>
    <section class="card calendar-card" aria-labelledby="calendarTitle">
      <h2 id="calendarTitle" class="sr-only">Calendar</h2>
      <div class="calendar-toolbar">
        <div class="calendar-month">
          <button class="calendar-nav" id="calendarPrev" type="button" aria-label="Previous month">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <h2 id="calendarMonthTitle">Month</h2>
          <button class="calendar-nav" id="calendarNext" type="button" aria-label="Next month">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
        <button class="calendar-today-btn" id="calendarToday" type="button">Today</button>
      </div>
      <div class="calendar-weekdays" aria-hidden="true">
        <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
      </div>
      <div class="calendar-grid" id="calendarGrid"></div>
      <div class="calendar-selected">
        <div class="calendar-selected-header">
          <h3>Events on <span id="selectedDateLabel"></span></h3>
        </div>
        <form class="event-form" id="eventForm">
          <div class="event-field">
            <label for="eventTitle">Title</label>
            <input id="eventTitle" type="text" placeholder="Event title" maxlength="80" autocomplete="off">
          </div>
          <div class="event-field event-field-wide">
            <label for="eventDescription">Description</label>
            <input id="eventDescription" type="text" placeholder="Add a short description" maxlength="200" autocomplete="off">
          </div>
          <div class="event-field">
            <label for="eventDate">Date</label>
            <input id="eventDate" type="date">
          </div>
          <div class="event-field">
            <label for="eventStart">Start time</label>
            <input id="eventStart" type="time">
          </div>
          <div class="event-field">
            <label for="eventCategory">Category</label>
            <select id="eventCategory">
              <option value="Personal">Personal</option>
              <option value="Study">Study</option>
              <option value="Work">Work</option>
            </select>
          </div>
          <div class="event-form-actions">
            <button class="event-add-button" type="submit" id="eventSubmitButton">Add Event</button>
            <button class="event-cancel" id="cancelEditEvent" type="button" hidden>Cancel</button>
          </div>
        </form>
        <p class="event-form-message" id="eventFormMessage" role="status"></p>
        <ul class="event-list" id="eventList"></ul>
        <p class="event-empty" id="eventEmpty">No events scheduled for this day.</p>
      </div>
    </section>
  `;
  footer.before(section);
}

function getViewFromHash() {
  const key = window.location.hash.replace('#', '');
  return viewMeta[key] ? key : 'dashboard';
}

function activateView(name, scrollToTop) {
  const target = viewMeta[name] ? name : 'dashboard';
  document.querySelectorAll('.view').forEach((view) => {
    view.classList.toggle('active', view.id === `view-${target}`);
  });
  document.querySelectorAll('.nav-item').forEach((item) => {
    const isActive = item.dataset.view === target;
    item.classList.toggle('active', isActive);
    if (isActive) {
      item.setAttribute('aria-current', 'page');
    } else {
      item.removeAttribute('aria-current');
    }
  });

  const meta = target === 'dashboard'
    ? { page: 'Dashboard', sub: 'Overview' }
    : viewMeta[target];

  document.getElementById('breadcrumbPage').textContent = meta.page;
  document.getElementById('breadcrumbSub').textContent = meta.sub;
  document.title = `${meta.page} | AI Life Assistant`;

  if (window.innerWidth <= 900) closeSidebar();

  if (scrollToTop && currentView !== null && currentView !== target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  currentView = target;
}

function setDatesAndGreeting() {
  const today = new Date();
  const hour = today.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  document.getElementById('greeting').textContent = greeting;
  document.getElementById('welcomeDate').textContent = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  document.getElementById('currentDate').textContent = today.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });
}

function addChatMessage(role, text) {
  chatMessages.push({ role, text });
  renderChat();
}

function renderChat() {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  container.innerHTML = chatMessages
    .map((message) => {
      if (message.typing) {
        return `
          <div class="chat-message assistant">
            <div class="chat-message-avatar" aria-hidden="true">AI</div>
            <div class="chat-bubble typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        `;
      }
      return `
      <div class="chat-message ${message.role}">
        <div class="chat-message-avatar" aria-hidden="true">${message.role === 'assistant' ? 'AI' : 'You'}</div>
        <div class="chat-bubble">${escapeHTML(message.text)}</div>
      </div>
    `;
    })
    .join('');
  container.scrollTop = container.scrollHeight;
}

function generateChatResponse(text) {
  const lower = text.toLowerCase();
  if (/^(hi|hello|hey|good (morning|afternoon|evening))/.test(lower)) {
    return 'Hello! I am your AI Life Assistant. I can help you plan your day, organize study time, manage tasks, and share productivity tips. What would you like to focus on?';
  }
  if (/plan|day|today|schedule/.test(lower)) {
    return 'For a strong daily plan: pick your top 3 priorities, block 90 minutes for deep work in the morning, schedule breaks, and review your plan each evening. Would you like me to suggest a sample schedule?';
  }
  if (/study|exam|revision|learn/.test(lower)) {
    return 'For effective studying: set clear goals, use 25-50 minute focus sessions with short breaks, and review material the same day. Try grouping similar subjects and protecting your best focus hours. Want a weekly study template?';
  }
  if (/time|manage|productivity|focus|task/.test(lower)) {
    return 'Time management tips: time-block your calendar, limit work-in-progress to 3 tasks, batch similar tasks, and take short breaks to avoid burnout. Small consistent steps beat long bursts. Need help prioritizing your tasks?';
  }
  if (/habit|routine/.test(lower)) {
    return 'Habits stick when they are tiny and tied to existing routines. Start with one habit, track it daily, and celebrate small wins. Consistency matters more than intensity.';
  }
  if (/note|write|idea/.test(lower)) {
    return 'Capture ideas quickly, then organize them later. Keep one inbox for new thoughts and review it weekly to turn ideas into action.';
  }
  return 'That is a great question. I am a demo assistant right now, but I can help with daily planning, study schedules, time management, productivity tips, habits, and notes. Try asking about one of those topics.';
}

function sendChatMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addChatMessage('user', text);
  input.value = '';
  clearFormMessage();

  const typingId = Date.now();
  chatMessages.push({ role: 'assistant', text: '', typing: true });
  renderChat();

  window.clearTimeout(typingTimer);
  typingTimer = window.setTimeout(() => {
    const index = chatMessages.findIndex((message) => message.typing);
    if (index !== -1) chatMessages.splice(index, 1);
    addChatMessage('assistant', generateChatResponse(text));
  }, 900);
}

function clearChat() {
  chatMessages = [];
  addChatMessage('assistant', 'Hello! I am your AI Life Assistant. How can I help you today?');
  showToast('Chat cleared');
}

const TASK_STORAGE_KEY = 'ai-life-assistant-tasks';

function loadTasks() {
  try {
    const stored = localStorage.getItem(TASK_STORAGE_KEY);
    if (stored === null) return null;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function saveTasks() {
  try {
    localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(taskManagerTasks));
  } catch (error) {
    showToast('Could not save tasks.');
  }
}

function updateTaskStats() {
  const total = taskManagerTasks.length;
  const completed = taskManagerTasks.filter((task) => task.completed).length;
  document.getElementById('taskTotal').textContent = String(total);
  document.getElementById('taskCompleted').textContent = String(completed);
  document.getElementById('taskPending').textContent = String(total - completed);
}

function taskMatchesFilter(task) {
  if (taskFilter === 'active') return !task.completed;
  if (taskFilter === 'completed') return task.completed;
  return true;
}

function renderTaskList() {
  const list = document.getElementById('taskList');
  const empty = document.getElementById('taskEmpty');
  if (!list) return;

  const visible = taskManagerTasks.filter(taskMatchesFilter);

  list.innerHTML = visible.map((task) => {
    const priority = task.priority.toLowerCase();
    const isEditing = editingTaskId === task.id;
    return `
      <li class="task-item${task.completed ? ' is-complete' : ''}${isEditing ? ' is-editing' : ''}" data-id="${task.id}">
        <label class="task-check">
          <input type="checkbox" data-id="${task.id}"${task.completed ? ' checked' : ''}>
          <span class="checkbox" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>
          </span>
          ${isEditing
            ? `<input class="task-edit-input" type="text" data-id="${task.id}" value="${escapeHTML(task.title)}" maxlength="120" aria-label="Edit task">`
            : `<span class="task-title">${escapeHTML(task.title)}</span>`}
          <span class="task-meta">
            <span class="tag category-${task.category.toLowerCase()}">${task.category}</span>
            <span class="priority ${priority}">${task.priority}</span>
          </span>
        </label>
        <div class="task-actions">
          ${isEditing
            ? `<button class="task-action" type="button" data-action="save" data-id="${task.id}" aria-label="Save task">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>
               </button>
               <button class="task-action" type="button" data-action="cancel" data-id="${task.id}" aria-label="Cancel editing">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
               </button>`
            : `<button class="task-action" type="button" data-action="edit" data-id="${task.id}" aria-label="Edit task">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
               </button>
               <button class="task-action task-delete" type="button" data-action="delete" data-id="${task.id}" aria-label="Delete task">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/></svg>
               </button>`}
        </div>
      </li>
    `;
  }).join('');

  updateTaskStats();
  empty.textContent = taskFilter === 'completed'
    ? 'No completed tasks yet.'
    : taskFilter === 'active'
      ? 'No active tasks. Nice work.'
      : 'No tasks yet. Add your first task above.';
  empty.style.display = visible.length ? 'none' : 'block';

  if (editingTaskId !== null) {
    const input = list.querySelector('.task-edit-input');
    if (input) {
      input.focus();
      input.select();
    }
  }
}

function addTask(title, category, priority) {
  taskManagerTasks.push({
    id: taskManagerId,
    title,
    category,
    priority,
    completed: false
  });
  taskManagerId += 1;
  saveTasks();
  renderTaskList();
}

function toggleTask(id) {
  const task = taskManagerTasks.find((item) => item.id === id);
  if (!task) return;
  task.completed = !task.completed;
  saveTasks();
  renderTaskList();
}

function saveEdit(id) {
  const input = document.querySelector(`.task-edit-input[data-id="${id}"]`);
  const value = input ? input.value.trim() : '';
  const task = taskManagerTasks.find((item) => item.id === id);
  if (task && value) {
    task.title = value;
    saveTasks();
  }
  editingTaskId = null;
  renderTaskList();
}

function deleteTask(id) {
  taskManagerTasks = taskManagerTasks.filter((task) => task.id !== id);
  if (editingTaskId === id) editingTaskId = null;
  saveTasks();
  renderTaskList();
}

function setFilter(filter) {
  taskFilter = filter;
  document.querySelectorAll('#taskFilters .filter-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === filter);
  });
  renderTaskList();
}

function initTaskManager() {
  const stored = loadTasks();
  taskManagerTasks = stored !== null
    ? stored
    : [
        { id: 1, title: 'Review project roadmap', category: 'Work', priority: 'High', completed: false },
        { id: 2, title: 'Study for data structures exam', category: 'Study', priority: 'High', completed: false },
        { id: 3, title: 'Plan weekend trip', category: 'Personal', priority: 'Medium', completed: true }
      ];
  taskManagerId = taskManagerTasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
  renderTaskList();
}

const STUDY_STORAGE_KEY = 'ai-life-assistant-study-sessions';

function loadStudySessions() {
  try {
    const stored = localStorage.getItem(STUDY_STORAGE_KEY);
    if (stored === null) return null;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function saveStudySessions() {
  try {
    localStorage.setItem(STUDY_STORAGE_KEY, JSON.stringify(studySessions));
  } catch (error) {
    showToast('Could not save study sessions.');
  }
}

function toDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function sessionDateTime(session) {
  return new Date(`${session.date}T${session.start}:00`);
}

function isUpcoming(session) {
  if (session.completed) return false;
  return sessionDateTime(session) > new Date();
}

function formatStudyDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function updateStudyStats() {
  const total = studySessions.length;
  const completed = studySessions.filter((session) => session.completed).length;
  const upcoming = studySessions.filter(isUpcoming).length;
  document.getElementById('studyTotal').textContent = String(total);
  document.getElementById('studyCompleted').textContent = String(completed);
  document.getElementById('studyUpcoming').textContent = String(upcoming);
}

function renderStudyList() {
  const list = document.getElementById('studyList');
  const empty = document.getElementById('studyEmpty');
  if (!list) return;

  const visible = studySessions.filter((session) => {
    if (studyFilter === 'upcoming') return isUpcoming(session);
    if (studyFilter === 'completed') return session.completed;
    return true;
  });

  list.innerHTML = visible.map((session) => {
    const isEditing = editingStudyId === session.id;
    return `
      <li class="study-item${session.completed ? ' is-complete' : ''}${isEditing ? ' is-editing' : ''}" data-id="${session.id}">
        <label class="study-check">
          <input type="checkbox" data-id="${session.id}"${session.completed ? ' checked' : ''}>
          <span class="study-checkbox" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>
          </span>
        </label>
        <div class="study-body">
          ${isEditing ? `
            <div class="study-edit-form">
              <div class="study-field">
                <label for="edit-subject">Subject</label>
                <input id="edit-subject" class="study-edit-field" data-field="subject" type="text" value="${escapeHTML(session.subject)}" maxlength="60">
              </div>
              <div class="study-field">
                <label for="edit-topic">Topic</label>
                <input id="edit-topic" class="study-edit-field" data-field="topic" type="text" value="${escapeHTML(session.topic)}" maxlength="120">
              </div>
              <div class="study-field">
                <label for="edit-date">Date</label>
                <input id="edit-date" class="study-edit-field" data-field="date" type="date" value="${session.date}">
              </div>
              <div class="study-field">
                <label for="edit-start">Start</label>
                <input id="edit-start" class="study-edit-field" data-field="start" type="time" value="${session.start}">
              </div>
              <div class="study-field">
                <label for="edit-end">End</label>
                <input id="edit-end" class="study-edit-field" data-field="end" type="time" value="${session.end}">
              </div>
              <div class="study-edit-actions">
                <button class="study-save" type="button" data-action="save" data-id="${session.id}">Save</button>
                <button class="study-cancel" type="button" data-action="cancel" data-id="${session.id}">Cancel</button>
              </div>
            </div>
          ` : `
            <div class="study-title-row">
              <strong>${escapeHTML(session.subject)}</strong>
              <span class="study-topic">${escapeHTML(session.topic)}</span>
            </div>
            <div class="study-meta">
              <span class="study-date">${formatStudyDate(session.date)}</span>
              <span class="study-time">${session.start} - ${session.end}</span>
              ${session.completed ? '<span class="study-done">Completed</span>' : ''}
            </div>
          `}
        </div>
        <div class="study-actions">
          ${isEditing ? '' : `
            <button class="study-action" type="button" data-action="edit" data-id="${session.id}" aria-label="Edit session">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
            </button>
            <button class="study-action study-delete" type="button" data-action="delete" data-id="${session.id}" aria-label="Delete session">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/></svg>
            </button>
          `}
        </div>
      </li>
    `;
  }).join('');

  updateStudyStats();
  empty.textContent = studyFilter === 'completed'
    ? 'No completed sessions yet.'
    : studyFilter === 'upcoming'
      ? 'No upcoming sessions. Nice planning.'
      : 'No study sessions yet. Schedule your first session above.';
  empty.style.display = visible.length ? 'none' : 'block';

  if (editingStudyId !== null) {
    const firstInput = list.querySelector('.study-edit-field');
    if (firstInput) firstInput.focus();
  }
}

function addStudySession(subject, topic, date, start, end) {
  studySessions.push({
    id: studySessionId,
    subject,
    topic,
    date,
    start,
    end,
    completed: false
  });
  studySessionId += 1;
  saveStudySessions();
  renderStudyList();
}

function toggleStudySession(id) {
  const session = studySessions.find((item) => item.id === id);
  if (!session) return;
  session.completed = !session.completed;
  saveStudySessions();
  renderStudyList();
}

function saveStudyEdit(id) {
  const form = document.querySelector(`.study-item[data-id="${id}"] .study-edit-form`);
  const session = studySessions.find((item) => item.id === id);
  if (!form || !session) return;

  const value = (field) => form.querySelector(`[data-field="${field}"]`).value;
  const subject = value('subject').trim();
  const topic = value('topic').trim();
  const date = value('date');
  const start = value('start');
  const end = value('end');
  const message = document.getElementById('studyFormMessage');

  if (!subject || !topic || !date || !start || !end) {
    message.textContent = 'Please fill in all fields.';
    return;
  }
  if (end <= start) {
    message.textContent = 'End time must be later than start time.';
    return;
  }

  session.subject = subject;
  session.topic = topic;
  session.date = date;
  session.start = start;
  session.end = end;
  saveStudySessions();
  editingStudyId = null;
  renderStudyList();
  showToast('Session updated');
}

function deleteStudySession(id) {
  studySessions = studySessions.filter((session) => session.id !== id);
  if (editingStudyId === id) editingStudyId = null;
  saveStudySessions();
  renderStudyList();
  showToast('Session deleted');
}

function setStudyFilter(filter) {
  studyFilter = filter;
  document.querySelectorAll('#studyFilters .filter-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.filter === filter);
  });
  renderStudyList();
}

function initStudyPlanner() {
  const stored = loadStudySessions();
  studySessions = stored !== null
    ? stored
    : [
        {
          id: 1,
          subject: 'Mathematics',
          topic: 'Algebra - chapter 4',
          date: toDateString(new Date(Date.now() + 86400000)),
          start: '09:00',
          end: '10:30',
          completed: false
        },
        {
          id: 2,
          subject: 'English',
          topic: 'Essay outline',
          date: toDateString(new Date(Date.now() + 172800000)),
          start: '16:00',
          end: '17:00',
          completed: true
        }
      ];
  studySessionId = studySessions.reduce((max, session) => Math.max(max, session.id), 0) + 1;
  renderStudyList();
}

const NOTES_STORAGE_KEY = 'ai-life-assistant-notes';

function loadNotes() {
  try {
    const stored = localStorage.getItem(NOTES_STORAGE_KEY);
    if (stored === null) return null;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function saveNotes() {
  try {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    showToast('Could not save notes.');
  }
}

function formatNoteDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function createNoteObject(title, description, category) {
  return {
    id: noteId,
    title,
    description,
    category,
    pinned: false,
    createdAt: toDateString(new Date())
  };
}

function renderNotes() {
  const grid = document.getElementById('notesGrid');
  const empty = document.getElementById('notesEmpty');
  if (!grid) return;

  const query = noteSearch.trim().toLowerCase();
  const filtered = notes
    .filter((note) => {
      if (!query) return true;
      return note.title.toLowerCase().includes(query) || note.description.toLowerCase().includes(query);
    })
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  grid.innerHTML = filtered.map((note) => {
    const isEditing = editingNoteId === note.id;
    return `
      <article class="note-card${note.pinned ? ' is-pinned' : ''}${isEditing ? ' is-editing' : ''}" data-id="${note.id}">
        ${isEditing ? `
          <div class="notes-field">
            <label for="edit-note-title">Title</label>
            <input id="edit-note-title" class="note-edit-field" data-field="title" type="text" value="${escapeHTML(note.title)}" maxlength="80">
          </div>
          <div class="notes-field notes-field-wide">
            <label for="edit-note-description">Description</label>
            <textarea id="edit-note-description" class="note-edit-field" data-field="description" rows="3" maxlength="1000">${escapeHTML(note.description)}</textarea>
          </div>
          <div class="notes-field">
            <label for="edit-note-category">Category</label>
            <select id="edit-note-category" class="note-edit-field" data-field="category">
              <option value="Personal"${note.category === 'Personal' ? ' selected' : ''}>Personal</option>
              <option value="Study"${note.category === 'Study' ? ' selected' : ''}>Study</option>
              <option value="Work"${note.category === 'Work' ? ' selected' : ''}>Work</option>
            </select>
          </div>
          <div class="notes-form-actions">
            <button class="notes-save" type="button" data-action="save" data-id="${note.id}">Save</button>
            <button class="notes-cancel" type="button" data-action="cancel" data-id="${note.id}">Cancel</button>
          </div>
        ` : `
          <div class="note-card-top">
            <span class="note-category category-${note.category.toLowerCase()}">${note.category}</span>
            <div class="note-card-actions">
              <button class="note-action" type="button" data-action="pin" data-id="${note.id}" aria-label="${note.pinned ? 'Unpin' : 'Pin'} note">
                <svg viewBox="0 0 24 24" fill="${note.pinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 4h6v5l3 3v2H6v-2l3-3z"/></svg>
              </button>
              <button class="note-action" type="button" data-action="edit" data-id="${note.id}" aria-label="Edit note">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
              </button>
              <button class="note-action note-delete" type="button" data-action="delete" data-id="${note.id}" aria-label="Delete note">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/></svg>
              </button>
            </div>
          </div>
          <h3 class="note-title">${escapeHTML(note.title)}</h3>
          <p class="note-description">${escapeHTML(note.description)}</p>
          <div class="note-footer">
            <span class="note-date">${formatNoteDate(note.createdAt)}</span>
            ${note.pinned ? '<span class="note-pin-label">Pinned</span>' : ''}
          </div>
        `}
      </article>
    `;
  }).join('');

  empty.textContent = filtered.length === 0
    ? (query ? 'No notes match your search.' : 'No notes yet. Click Create Note to add your first note.')
    : '';
  empty.style.display = filtered.length === 0 ? 'block' : 'none';

  if (editingNoteId !== null) {
    const firstInput = grid.querySelector('.note-edit-field');
    if (firstInput) firstInput.focus();
  }
}

function openNoteForm() {
  noteFormOpen = true;
  editingNoteId = null;
  const form = document.getElementById('notesForm');
  const title = document.getElementById('noteTitle');
  const description = document.getElementById('noteDescription');
  if (form) form.hidden = false;
  if (title) title.value = '';
  if (description) description.value = '';
  if (title) title.focus();
  renderNotes();
}

function closeNoteForm() {
  noteFormOpen = false;
  editingNoteId = null;
  const form = document.getElementById('notesForm');
  if (form) form.hidden = true;
  renderNotes();
}

function submitNote() {
  const title = document.getElementById('noteTitle').value.trim();
  const description = document.getElementById('noteDescription').value.trim();
  const category = document.getElementById('noteCategory').value;
  const message = document.getElementById('notesFormMessage');

  if (!title) {
    message.textContent = 'Please enter a note title.';
    document.getElementById('noteTitle').focus();
    return;
  }
  if (!description) {
    message.textContent = 'Please enter a note description.';
    document.getElementById('noteDescription').focus();
    return;
  }

  notes.push(createNoteObject(title, description, category));
  noteId += 1;
  saveNotes();
  noteFormOpen = false;
  editingNoteId = null;
  const form = document.getElementById('notesForm');
  if (form) form.hidden = true;
  document.getElementById('noteTitle').value = '';
  document.getElementById('noteDescription').value = '';
  message.textContent = '';
  renderNotes();
  showToast('Note saved');
}

function saveNoteEdit(id) {
  const card = document.querySelector(`.note-card[data-id="${id}"]`);
  const note = notes.find((item) => item.id === id);
  if (!card || !note) return;

  const value = (field) => card.querySelector(`[data-field="${field}"]`).value;
  const title = value('title').trim();
  const description = value('description').trim();
  const category = value('category');
  const message = document.getElementById('notesFormMessage');

  if (!title || !description) {
    message.textContent = 'Please fill in the title and description.';
    return;
  }

  note.title = title;
  note.description = description;
  note.category = category;
  saveNotes();
  editingNoteId = null;
  renderNotes();
  showToast('Note updated');
}

function deleteNote(id) {
  notes = notes.filter((note) => note.id !== id);
  if (editingNoteId === id) editingNoteId = null;
  saveNotes();
  renderNotes();
  showToast('Note deleted');
}

function togglePin(id) {
  const note = notes.find((item) => item.id === id);
  if (!note) return;
  note.pinned = !note.pinned;
  saveNotes();
  renderNotes();
}

function initNotes() {
  const stored = loadNotes();
  notes = stored !== null ? stored : [];
  noteId = notes.reduce((max, note) => Math.max(max, note.id), 0) + 1;
  renderNotes();
}

const HABIT_STORAGE_KEY = 'ai-life-assistant-habits';

function loadHabits() {
  try {
    const stored = localStorage.getItem(HABIT_STORAGE_KEY);
    if (stored === null) return null;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function saveHabits() {
  try {
    localStorage.setItem(HABIT_STORAGE_KEY, JSON.stringify(habits));
  } catch (error) {
    showToast('Could not save habits.');
  }
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function daysAgoString(count) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - count);
  return dateKey(date);
}

function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

function addDays(date, amount) {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
}

function hasCompletionInWeek(date, completionSet) {
  const monday = new Date(date);
  const day = monday.getDay();
  const offset = day === 0 ? -6 : 1 - day;
  monday.setDate(monday.getDate() + offset);
  for (let i = 0; i < 7; i += 1) {
    if (completionSet.has(dateKey(addDays(monday, i)))) return true;
  }
  return false;
}

function calculateStreak(habit) {
  const completionSet = new Set(habit.completions);
  if (habit.frequency === 'Weekly') {
    let streak = 0;
    let cursor = startOfToday();
    if (!hasCompletionInWeek(cursor, completionSet)) {
      cursor = addDays(cursor, -7);
    }
    while (hasCompletionInWeek(cursor, completionSet)) {
      streak += 1;
      cursor = addDays(cursor, -7);
    }
    return streak;
  }

  let cursor = startOfToday();
  if (!completionSet.has(dateKey(cursor))) cursor = addDays(cursor, -1);
  let streak = 0;
  while (completionSet.has(dateKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

function updateHabitStats() {
  const today = dateKey(startOfToday());
  const completedToday = habits.filter((habit) => habit.completions.includes(today)).length;
  const pending = habits.length - completedToday;
  const percent = habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;
  document.getElementById('habitCompletedToday').textContent = String(completedToday);
  document.getElementById('habitPending').textContent = String(pending);
  document.getElementById('habitPercent').textContent = `${percent}%`;
}

function renderWeeklyProgress() {
  const container = document.getElementById('weeklyDays');
  const label = document.getElementById('weeklyLabel');
  if (!container) return;

  const today = startOfToday();
  const days = [];
  for (let i = 6; i >= 0; i -= 1) days.push(addDays(today, -i));

  const total = habits.length;
  container.innerHTML = days.map((date) => {
    const key = dateKey(date);
    const count = habits.filter((habit) => habit.completions.includes(key)).length;
    const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dayNum = date.getDate();
    return `<div class="weekly-day"><span class="weekly-weekday">${weekday}</span><span class="weekly-date">${dayNum}</span><span class="weekly-count">${count}/${total}</span></div>`;
  }).join('');

  const doneToday = habits.filter((habit) => habit.completions.includes(dateKey(today))).length;
  if (label) label.textContent = total > 0 ? `${doneToday}/${total} today` : 'No habits yet';
}

function renderHabitList() {
  const list = document.getElementById('habitList');
  const empty = document.getElementById('habitEmpty');
  if (!list) return;

  const today = dateKey(startOfToday());
  list.innerHTML = habits.map((habit) => {
    const completedToday = habit.completions.includes(today);
    const isEditing = editingHabitId === habit.id;
    const streak = calculateStreak(habit);
    return `
      <li class="habit-item${completedToday ? ' is-complete' : ''}${isEditing ? ' is-editing' : ''}" data-id="${habit.id}">
        <label class="habit-check">
          <input type="checkbox" data-id="${habit.id}"${completedToday ? ' checked' : ''}>
          <span class="habit-checkbox" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>
          </span>
        </label>
        <div class="habit-body">
          ${isEditing ? `
            <div class="habit-edit-form">
              <div class="habit-field">
                <label for="edit-habit-name">Name</label>
                <input id="edit-habit-name" class="habit-edit-field" data-field="name" type="text" value="${escapeHTML(habit.name)}" maxlength="60">
              </div>
              <div class="habit-field">
                <label for="edit-habit-category">Category</label>
                <select id="edit-habit-category" class="habit-edit-field" data-field="category">
                  <option value="Health"${habit.category === 'Health' ? ' selected' : ''}>Health</option>
                  <option value="Study"${habit.category === 'Study' ? ' selected' : ''}>Study</option>
                  <option value="Personal"${habit.category === 'Personal' ? ' selected' : ''}>Personal</option>
                  <option value="Work"${habit.category === 'Work' ? ' selected' : ''}>Work</option>
                </select>
              </div>
              <div class="habit-field">
                <label for="edit-habit-frequency">Frequency</label>
                <select id="edit-habit-frequency" class="habit-edit-field" data-field="frequency">
                  <option value="Daily"${habit.frequency === 'Daily' ? ' selected' : ''}>Daily</option>
                  <option value="Weekly"${habit.frequency === 'Weekly' ? ' selected' : ''}>Weekly</option>
                </select>
              </div>
              <div class="habit-edit-actions">
                <button class="habit-save" type="button" data-action="save" data-id="${habit.id}">Save</button>
                <button class="habit-cancel" type="button" data-action="cancel" data-id="${habit.id}">Cancel</button>
              </div>
            </div>
          ` : `
            <div class="habit-title-row">
              <strong>${escapeHTML(habit.name)}</strong>
              ${completedToday ? '<span class="habit-done">Done today</span>' : ''}
            </div>
            <div class="habit-meta">
              <span class="habit-category category-${habit.category.toLowerCase()}">${habit.category}</span>
              <span class="habit-frequency">${habit.frequency}</span>
              <span class="habit-streak">Streak ${streak} ${habit.frequency === 'Daily' ? 'day' : 'week'}${streak === 1 ? '' : 's'}</span>
            </div>
          `}
        </div>
        <div class="habit-actions">
          ${isEditing ? '' : `
            <button class="habit-action" type="button" data-action="edit" data-id="${habit.id}" aria-label="Edit habit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
            </button>
            <button class="habit-action habit-delete" type="button" data-action="delete" data-id="${habit.id}" aria-label="Delete habit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/></svg>
            </button>
          `}
        </div>
      </li>
    `;
  }).join('');

  empty.style.display = habits.length === 0 ? 'block' : 'none';
  updateHabitStats();
  renderWeeklyProgress();

  if (editingHabitId !== null) {
    const firstInput = list.querySelector('.habit-edit-field');
    if (firstInput) firstInput.focus();
  }
}

function addHabit(name, category, frequency) {
  habits.push({
    id: habitId,
    name,
    category,
    frequency,
    completions: []
  });
  habitId += 1;
  saveHabits();
  renderHabitList();
}

function toggleHabit(id) {
  const habit = habits.find((item) => item.id === id);
  if (!habit) return;
  const today = dateKey(startOfToday());
  if (habit.completions.includes(today)) {
    habit.completions = habit.completions.filter((key) => key !== today);
  } else {
    habit.completions.push(today);
  }
  saveHabits();
  renderHabitList();
}

function saveHabitEdit(id) {
  const item = document.querySelector(`.habit-item[data-id="${id}"] .habit-edit-form`);
  const habit = habits.find((entry) => entry.id === id);
  if (!item || !habit) return;

  const value = (field) => item.querySelector(`[data-field="${field}"]`).value;
  const name = value('name').trim();
  const category = value('category');
  const frequency = value('frequency');
  const message = document.getElementById('habitFormMessage');

  if (!name) {
    message.textContent = 'Please enter a habit name.';
    return;
  }
  habit.name = name;
  habit.category = category;
  habit.frequency = frequency;
  saveHabits();
  editingHabitId = null;
  renderHabitList();
  showToast('Habit updated');
}

function deleteHabit(id) {
  habits = habits.filter((habit) => habit.id !== id);
  if (editingHabitId === id) editingHabitId = null;
  saveHabits();
  renderHabitList();
  showToast('Habit deleted');
}

function initHabits() {
  const stored = loadHabits();
  habits = stored !== null ? stored : [
    { id: 1, name: 'Drink water', category: 'Health', frequency: 'Daily', completions: [daysAgoString(0), daysAgoString(1), daysAgoString(2), daysAgoString(3)] },
    { id: 2, name: 'Read 20 pages', category: 'Study', frequency: 'Daily', completions: [daysAgoString(0), daysAgoString(1)] },
    { id: 3, name: 'Plan the week', category: 'Personal', frequency: 'Weekly', completions: [daysAgoString(0), daysAgoString(7)] }
  ];
  habitId = habits.reduce((max, habit) => Math.max(max, habit.id), 0) + 1;
  renderHabitList();
}

const EVENTS_STORAGE_KEY = 'ai-life-assistant-events';

function loadEvents() {
  try {
    const stored = localStorage.getItem(EVENTS_STORAGE_KEY);
    if (stored === null) return null;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function saveEvents() {
  try {
    localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(calendarEvents));
  } catch (error) {
    showToast('Could not save events.');
  }
}

function startOfMonth(date) {
  const result = new Date(date);
  result.setDate(1);
  result.setHours(0, 0, 0, 0);
  return result;
}

function addMonths(date, amount) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + amount);
  result.setHours(0, 0, 0, 0);
  return result;
}

function formatCalendarDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

function eventsForDate(dateString) {
  return calendarEvents
    .filter((event) => event.date === dateString)
    .sort((a, b) => a.start.localeCompare(b.start));
}

function renderCalendar() {
  const grid = document.getElementById('calendarGrid');
  if (!grid || !calendarViewDate) return;

  const year = calendarViewDate.getFullYear();
  const month = calendarViewDate.getMonth();
  document.getElementById('calendarMonthTitle').textContent = calendarViewDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  const first = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = first.getDay();
  const todayKey = dateKey(new Date());
  const cells = [];

  for (let i = startOffset - 1; i >= 0; i -= 1) {
    cells.push({ date: new Date(year, month, -i), otherMonth: true });
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push({ date: new Date(year, month, day), otherMonth: false });
  }
  let nextDay = 1;
  while (cells.length % 7 !== 0) {
    cells.push({ date: new Date(year, month + 1, nextDay), otherMonth: true });
    nextDay += 1;
  }

  grid.innerHTML = cells.map(({ date, otherMonth }) => {
    const key = dateKey(date);
    const dayEvents = eventsForDate(key);
    const dots = dayEvents
      .slice(0, 2)
      .map((event) => `<span class="calendar-dot category-${event.category.toLowerCase()}"></span>`)
      .join('');
    const more = dayEvents.length > 2 ? `<span class="calendar-more">+${dayEvents.length - 2}</span>` : '';
    const isToday = key === todayKey;
    const isSelected = key === selectedDate;
    return `<button type="button" class="calendar-day${otherMonth ? ' is-other' : ''}${isToday ? ' is-today' : ''}${isSelected ? ' is-selected' : ''}" data-date="${key}">
      <span class="calendar-day-num">${date.getDate()}</span>
      <span class="calendar-events">${dots}${more}</span>
    </button>`;
  }).join('');
}

function renderSelectedEvents() {
  const list = document.getElementById('eventList');
  const empty = document.getElementById('eventEmpty');
  if (!list || !selectedDate) return;

  const dayEvents = eventsForDate(selectedDate);
  document.getElementById('selectedDateLabel').textContent = formatCalendarDate(selectedDate);

  list.innerHTML = dayEvents.map((event) => `
    <li class="event-item" data-id="${event.id}">
      <div class="event-main">
        <div class="event-title-row">
          <strong>${escapeHTML(event.title)}</strong>
          <span class="event-category category-${event.category.toLowerCase()}">${event.category}</span>
        </div>
        ${event.description ? `<p class="event-desc">${escapeHTML(event.description)}</p>` : ''}
        <span class="event-time">${event.start}</span>
      </div>
      <div class="event-actions">
        <button class="event-action" type="button" data-action="edit" data-id="${event.id}" aria-label="Edit event">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
        </button>
        <button class="event-action event-delete" type="button" data-action="delete" data-id="${event.id}" aria-label="Delete event">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/></svg>
        </button>
      </div>
    </li>
  `).join('');

  empty.style.display = dayEvents.length === 0 ? 'block' : 'none';
}

function renderCalendarView() {
  renderCalendar();
  renderSelectedEvents();
}

function startEditEvent(id) {
  const event = calendarEvents.find((item) => item.id === id);
  if (!event) return;
  editingEventId = id;
  document.getElementById('eventTitle').value = event.title;
  document.getElementById('eventDescription').value = event.description;
  document.getElementById('eventDate').value = event.date;
  document.getElementById('eventStart').value = event.start;
  document.getElementById('eventCategory').value = event.category;
  document.getElementById('eventSubmitButton').textContent = 'Update Event';
  document.getElementById('cancelEditEvent').hidden = false;
  document.getElementById('eventFormMessage').textContent = '';
}

function cancelEditEvent() {
  editingEventId = null;
  document.getElementById('eventForm').reset();
  document.getElementById('eventDate').value = selectedDate;
  document.getElementById('eventSubmitButton').textContent = 'Add Event';
  document.getElementById('cancelEditEvent').hidden = true;
  document.getElementById('eventFormMessage').textContent = '';
}

function submitEvent() {
  const title = document.getElementById('eventTitle').value.trim();
  const description = document.getElementById('eventDescription').value.trim();
  const date = document.getElementById('eventDate').value;
  const start = document.getElementById('eventStart').value;
  const category = document.getElementById('eventCategory').value;
  const message = document.getElementById('eventFormMessage');

  if (!title || !date || !start) {
    message.textContent = 'Please add a title, date, and start time.';
    return;
  }

  if (editingEventId !== null) {
    const event = calendarEvents.find((item) => item.id === editingEventId);
    if (event) {
      event.title = title;
      event.description = description;
      event.date = date;
      event.start = start;
      event.category = category;
      saveEvents();
      cancelEditEvent();
      renderCalendarView();
      showToast('Event updated');
    }
    return;
  }

  calendarEvents.push({
    id: calendarEvents.reduce((max, event) => Math.max(max, event.id), 0) + 1,
    title,
    description,
    date,
    start,
    category
  });
  saveEvents();
  document.getElementById('eventForm').reset();
  document.getElementById('eventDate').value = selectedDate;
  renderCalendarView();
  showToast('Event added');
}

function deleteEvent(id) {
  calendarEvents = calendarEvents.filter((event) => event.id !== id);
  if (editingEventId === id) cancelEditEvent();
  saveEvents();
  renderCalendarView();
  showToast('Event deleted');
}

function initCalendar() {
  const stored = loadEvents();
  calendarEvents = stored !== null ? stored : [
    { id: 1, title: 'Team stand-up', description: 'Weekly sync', date: daysAgoString(0), start: '09:30', category: 'Work' },
    { id: 2, title: 'Study session', description: 'Algebra review', date: daysAgoString(1), start: '18:00', category: 'Study' },
    { id: 3, title: 'Dinner with friends', description: 'Reschedule if needed', date: daysAgoString(2), start: '19:00', category: 'Personal' }
  ];
  calendarViewDate = startOfMonth(new Date());
  selectedDate = dateKey(new Date());
  renderCalendarView();
}

function bindEvents() {
  menuToggle.addEventListener('click', openSidebar);
  sidebarClose.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSidebar();
  });

  window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
    if (event.matches) closeSidebar();
  });

  document.querySelectorAll('.nav-item').forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      const target = item.dataset.view;
      activateView(target, true);
      window.history.pushState(null, '', `#${target}`);
      if (window.innerWidth <= 900) closeSidebar();
    });
  });

  window.addEventListener('hashchange', () => {
    activateView(getViewFromHash(), true);
  });

  document.getElementById('scrollSchedule').addEventListener('click', () => {
    document.getElementById('scheduleTitle').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('focusTaskInput').addEventListener('click', () => {
    const quickCard = document.querySelector('.quick-card');
    if (window.innerWidth <= 1024) {
      quickCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => quickTaskInput.focus({ preventScroll: true }), 400);
    } else {
      quickTaskInput.focus({ preventScroll: true });
    }
  });

  document.getElementById('notificationsButton').addEventListener('click', () => {
    showToast('You are all caught up — no new notifications.');
  });

  document.getElementById('goCalendar').addEventListener('click', () => {
    window.location.hash = 'calendar';
  });

  quickTaskList.addEventListener('change', (event) => {
    const checkbox = event.target.closest('input[type="checkbox"]');
    if (!checkbox) return;

    const id = Number(checkbox.dataset.id);
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    task.completed = checkbox.checked;
    const item = checkbox.closest('.quick-task');
    if (item) item.classList.toggle('is-complete', task.completed);
    updateStats();
    showToast(task.completed ? 'Task completed' : 'Task reopened');
  });

  quickTaskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = quickTaskInput.value.trim();

    if (value.length < 2) {
      showFormError('Please add a task with at least 2 characters.');
      quickTaskInput.focus();
      return;
    }

    const task = {
      id: nextTaskId,
      title: value,
      completed: false,
      priority: 'Medium',
      quick: true
    };
    nextTaskId += 1;
    tasks.push(task);
    renderQuickTasks();

    const newItem = quickTaskList.querySelector(`[data-id="${task.id}"]`);
    if (newItem) {
      newItem.classList.add('is-new');
      newItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    quickTaskInput.value = '';
    clearFormMessage();
    showToast('Quick task added');
    quickTaskInput.focus({ preventScroll: true });
  });

  quickTaskInput.addEventListener('input', clearFormMessage);

  const chatForm = document.getElementById('chatForm');
  if (chatForm) {
    chatForm.addEventListener('submit', (event) => {
      event.preventDefault();
      sendChatMessage();
    });
  }

  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendChatMessage();
      }
    });
  }

  const clearChatButton = document.getElementById('clearChatButton');
  if (clearChatButton) {
    clearChatButton.addEventListener('click', clearChat);
  }

  const taskForm = document.getElementById('taskForm');
  if (taskForm) {
    taskForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = document.getElementById('taskInput');
      const title = input.value.trim();
      if (!title) {
        const message = document.getElementById('taskFormMessage');
        message.textContent = 'Please enter a task name.';
        input.focus();
        return;
      }
      const category = document.getElementById('taskCategory').value;
      const priority = document.getElementById('taskPriority').value;
      addTask(title, category, priority);
      input.value = '';
      const message = document.getElementById('taskFormMessage');
      message.textContent = '';
      input.focus();
      showToast('Task added');
    });
  }

  const taskList = document.getElementById('taskList');
  if (taskList) {
    taskList.addEventListener('change', (event) => {
      const checkbox = event.target.closest('input[type="checkbox"]');
      if (checkbox) toggleTask(Number(checkbox.dataset.id));
    });

    taskList.addEventListener('click', (event) => {
      const actionButton = event.target.closest('[data-action]');
      if (!actionButton) return;
      const id = Number(actionButton.dataset.id);
      const action = actionButton.dataset.action;
      if (action === 'edit') {
        editingTaskId = id;
        renderTaskList();
      } else if (action === 'delete') {
        deleteTask(id);
        showToast('Task deleted');
      } else if (action === 'save') {
        saveEdit(id);
      } else if (action === 'cancel') {
        editingTaskId = null;
        renderTaskList();
      }
    });

    taskList.addEventListener('keydown', (event) => {
      if (!event.target.matches('.task-edit-input')) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        saveEdit(Number(event.target.dataset.id));
      } else if (event.key === 'Escape') {
        editingTaskId = null;
        renderTaskList();
      }
    });
  }

  const taskFilters = document.getElementById('taskFilters');
  if (taskFilters) {
    taskFilters.addEventListener('click', (event) => {
      const button = event.target.closest('.filter-btn');
      if (button) setFilter(button.dataset.filter);
    });
  }

  const studyForm = document.getElementById('studyForm');
  if (studyForm) {
    studyForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const subject = document.getElementById('studySubject').value.trim();
      const topic = document.getElementById('studyTopic').value.trim();
      const date = document.getElementById('studyDate').value;
      const start = document.getElementById('studyStart').value;
      const end = document.getElementById('studyEnd').value;
      const message = document.getElementById('studyFormMessage');

      if (!subject || !topic || !date || !start || !end) {
        message.textContent = 'Please fill in all fields.';
        return;
      }
      if (end <= start) {
        message.textContent = 'End time must be later than start time.';
        return;
      }

      addStudySession(subject, topic, date, start, end);
      studyForm.reset();
      message.textContent = '';
      showToast('Study session scheduled');
    });
  }

  const studyList = document.getElementById('studyList');
  if (studyList) {
    studyList.addEventListener('change', (event) => {
      const checkbox = event.target.closest('input[type="checkbox"]');
      if (checkbox) toggleStudySession(Number(checkbox.dataset.id));
    });

    studyList.addEventListener('click', (event) => {
      const actionButton = event.target.closest('[data-action]');
      if (!actionButton) return;
      const id = Number(actionButton.dataset.id);
      const action = actionButton.dataset.action;
      if (action === 'edit') {
        editingStudyId = id;
        renderStudyList();
      } else if (action === 'delete') {
        deleteStudySession(id);
      } else if (action === 'save') {
        saveStudyEdit(id);
      } else if (action === 'cancel') {
        editingStudyId = null;
        renderStudyList();
      }
    });
  }

  const studyFilters = document.getElementById('studyFilters');
  if (studyFilters) {
    studyFilters.addEventListener('click', (event) => {
      const button = event.target.closest('.filter-btn');
      if (button) setStudyFilter(button.dataset.filter);
    });
  }

  const createNoteButton = document.getElementById('createNoteButton');
  if (createNoteButton) createNoteButton.addEventListener('click', openNoteForm);

  const cancelNoteButton = document.getElementById('cancelNoteButton');
  if (cancelNoteButton) cancelNoteButton.addEventListener('click', closeNoteForm);

  const notesForm = document.getElementById('notesForm');
  if (notesForm) {
    notesForm.addEventListener('submit', (event) => {
      event.preventDefault();
      submitNote();
    });
  }

  const notesSearch = document.getElementById('notesSearch');
  if (notesSearch) {
    notesSearch.addEventListener('input', (event) => {
      noteSearch = event.target.value;
      renderNotes();
    });
  }

  const notesGrid = document.getElementById('notesGrid');
  if (notesGrid) {
    notesGrid.addEventListener('click', (event) => {
      const actionButton = event.target.closest('[data-action]');
      if (!actionButton) return;
      const id = Number(actionButton.dataset.id);
      const action = actionButton.dataset.action;
      if (action === 'pin') togglePin(id);
      else if (action === 'edit') {
        editingNoteId = id;
        renderNotes();
      } else if (action === 'delete') deleteNote(id);
      else if (action === 'save') saveNoteEdit(id);
      else if (action === 'cancel') {
        editingNoteId = null;
        renderNotes();
      }
    });
  }

  const habitForm = document.getElementById('habitForm');
  if (habitForm) {
    habitForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('habitName').value.trim();
      const category = document.getElementById('habitCategory').value;
      const frequency = document.getElementById('habitFrequency').value;
      const message = document.getElementById('habitFormMessage');
      if (!name) {
        message.textContent = 'Please enter a habit name.';
        document.getElementById('habitName').focus();
        return;
      }
      addHabit(name, category, frequency);
      habitForm.reset();
      message.textContent = '';
      showToast('Habit added');
    });
  }

  const habitList = document.getElementById('habitList');
  if (habitList) {
    habitList.addEventListener('change', (event) => {
      const checkbox = event.target.closest('input[type="checkbox"]');
      if (checkbox) toggleHabit(Number(checkbox.dataset.id));
    });

    habitList.addEventListener('click', (event) => {
      const actionButton = event.target.closest('[data-action]');
      if (!actionButton) return;
      const id = Number(actionButton.dataset.id);
      const action = actionButton.dataset.action;
      if (action === 'edit') {
        editingHabitId = id;
        renderHabitList();
      } else if (action === 'delete') deleteHabit(id);
      else if (action === 'save') saveHabitEdit(id);
      else if (action === 'cancel') {
        editingHabitId = null;
        renderHabitList();
      }
    });
  }

  const calendarPrev = document.getElementById('calendarPrev');
  if (calendarPrev) calendarPrev.addEventListener('click', () => {
    calendarViewDate = addMonths(calendarViewDate, -1);
    renderCalendar();
  });

  const calendarNext = document.getElementById('calendarNext');
  if (calendarNext) calendarNext.addEventListener('click', () => {
    calendarViewDate = addMonths(calendarViewDate, 1);
    renderCalendar();
  });

  const calendarTodayButton = document.getElementById('calendarToday');
  if (calendarTodayButton) calendarTodayButton.addEventListener('click', () => {
    calendarViewDate = startOfMonth(new Date());
    selectedDate = dateKey(new Date());
    document.getElementById('eventDate').value = selectedDate;
    renderCalendarView();
  });

  const calendarGrid = document.getElementById('calendarGrid');
  if (calendarGrid) {
    calendarGrid.addEventListener('click', (event) => {
      const dayButton = event.target.closest('.calendar-day');
      if (!dayButton) return;
      selectedDate = dayButton.dataset.date;
      document.getElementById('eventDate').value = selectedDate;
      if (editingEventId !== null) cancelEditEvent();
      renderCalendarView();
    });
  }

  const eventForm = document.getElementById('eventForm');
  if (eventForm) {
    eventForm.addEventListener('submit', (event) => {
      event.preventDefault();
      submitEvent();
    });
  }

  const cancelEditEventButton = document.getElementById('cancelEditEvent');
  if (cancelEditEventButton) cancelEditEventButton.addEventListener('click', () => {
    cancelEditEvent();
  });

  const eventList = document.getElementById('eventList');
  if (eventList) {
    eventList.addEventListener('click', (event) => {
      const actionButton = event.target.closest('[data-action]');
      if (!actionButton) return;
      const id = Number(actionButton.dataset.id);
      const action = actionButton.dataset.action;
      if (action === 'edit') startEditEvent(id);
      else if (action === 'delete') deleteEvent(id);
    });
  }
}

setDatesAndGreeting();
renderSchedule();
renderQuickTasks();
updateStats();
Object.entries(viewMeta).forEach(([key, meta]) => {
  if (key === 'ai-assistant') {
    createChatView(key, meta);
  } else if (key === 'tasks') {
    createTaskView(key, meta);
  } else if (key === 'study-planner') {
    createStudyView(key, meta);
  } else if (key === 'notes') {
    createNotesView(key, meta);
  } else if (key === 'habit-tracker') {
    createHabitView(key, meta);
  } else if (key === 'calendar') {
    createCalendarView(key, meta);
  } else {
    createPlaceholderView(key, meta);
  }
});
chatMessages = [{ role: 'assistant', text: "Hello! I'm your AI Life Assistant. How can I help you today?" }];
renderChat();
initTaskManager();
initStudyPlanner();
initNotes();
initHabits();
initCalendar();
bindEvents();

if (window.location.hash && !viewMeta[window.location.hash.replace('#', '')]) {
  window.history.replaceState(null, '', '#dashboard');
}

activateView(getViewFromHash(), false);
