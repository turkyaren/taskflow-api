let tasks = require('../data/tasks');

// Görevleri listeleme (GET /tasks)
const getAllTasks = (req, res) => {
  res.status(200).json(tasks);
};

// Tek bir görevi getirme (GET /tasks/:id)
const getTaskById = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: 'Görev bulunamadı.' });
  }

  res.status(200).json(task);
};

// Yeni görev oluşturma (POST /tasks)
const createTask = (req, res) => {
  const { title, description, status, priority, assignee } = req.body;

  
  if (!title || !description || !assignee) {
    return res.status(400).json({ 
      error: 'Lütfen zorunlu alanları (title, description, assignee) eksiksiz doldurun.' 
    });
  }

  const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

  const newTask = {
    id: newId,
    title,
    description,
    status: status || 'pending',       
    priority: priority || 'medium',    
    assignee,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
};

// Görevi güncelleme (PUT /tasks/:id)
const updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Güncellenecek görev bulunamadı.' });
  }

  const { title, description, status, priority, assignee } = req.body;

  
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title || tasks[taskIndex].title,
    description: description || tasks[taskIndex].description,
    status: status || tasks[taskIndex].status,
    priority: priority || tasks[taskIndex].priority,
    assignee: assignee || tasks[taskIndex].assignee
  };

  res.status(200).json(tasks[taskIndex]);
};

// Görevi silme (DELETE /tasks/:id)
const deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Silinecek görev bulunamadı.' });
  }

  const deletedTask = tasks.splice(taskIndex, 1);
  res.status(200).json({ 
    message: 'Görev başarıyla silindi.', 
    deletedTask: deletedTask[0] 
  });
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
