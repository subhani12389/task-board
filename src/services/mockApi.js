const API_DELAY = 1000;
const FAILURE_RATE = 0;


let tasks = [
  { id: 'task-1', columnId: 'todo', title: 'Plan sprint', description: 'Define roadmap' },
  { id: 'task-2', columnId: 'inprogress', title: 'Build UI', description: 'Design components' }
];

let columns = [
  { id: 'todo', title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'done', title: 'Done' }
];

const simulateApiCall = (data) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < FAILURE_RATE) {
        reject(new Error('Network error. Please try again.'));
      } else {
        resolve(data);
      }
    }, API_DELAY);
  });

export const fetchTasks = () => simulateApiCall(tasks);
export const fetchColumns = () => simulateApiCall(columns);

export const addTaskApi = (task) =>
  simulateApiCall(task).then((res) => {
    tasks.push(res);
    return res;
  });

export const updateTaskApi = (updatedTask) =>
  simulateApiCall(updatedTask).then((res) => {
    tasks = tasks.map((t) => (t.id === res.id ? res : t));
    return res;
  });

export const deleteTaskApi = (taskId) =>
  simulateApiCall(taskId).then(() => {
    tasks = tasks.filter((t) => t.id !== taskId);
    return { success: true };
  });

export const moveTaskApi = (taskId, newColumnId) =>
  simulateApiCall({ taskId, newColumnId }).then(() => {
    tasks = tasks.map(t =>
      t.id === taskId
        ? { ...t, columnId: newColumnId }
        : t
    )
  })

