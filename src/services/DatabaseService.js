import SQLite from 'react-native-sqlite-storage';

class DatabaseService {
  static db = null;
  static isInitialized = false;

  static async initDatabase() {
    try {
      console.log('📁 Initializing database...');

      DatabaseService.db = await SQLite.openDatabase({
        name: 'TaskTracker.db',
        location: 'default',
      });

      await DatabaseService.createTables();
      DatabaseService.isInitialized = true;
      console.log('✅ Database initialized successfully');
    } catch (error) {
      console.error('❌ Database initialization failed:', error);
      DatabaseService.isInitialized = false;
      throw error;
    }
  }

  static async waitForInitialization() {
    let attempts = 0;
    const maxAttempts = 50; // 5 seconds max wait
    
    console.log('⏳ Waiting for database initialization...', DatabaseService.isInitialized);
    
    while (!DatabaseService.isInitialized && attempts < maxAttempts) {
      await new Promise(resolve => setTimeout(resolve, 100));
      attempts++;
    }
    
    if (!DatabaseService.isInitialized) {
      console.error('❌ Database initialization timeout after', attempts, 'attempts');
      throw new Error('Database initialization timeout');
    }
    
    console.log('✅ Database is ready!');
  }

  static async createTables() {
    return new Promise((resolve, reject) => {
      DatabaseService.db.transaction((tx) => {
        // Create tasks table
        tx.executeSql(
          `CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            priority TEXT DEFAULT 'medium',
            status TEXT DEFAULT 'pending',
            completed BOOLEAN DEFAULT 0,
            dueDate TEXT,
            createdAt TEXT NOT NULL,
            updatedAt TEXT NOT NULL,
            completedAt TEXT,
            category TEXT,
            tags TEXT,
            location TEXT,
            reminder TEXT
          )`,
          [],
          () => {
            console.log('✅ Tasks table created successfully');
            resolve();
          },
          (error) => {
            console.error('❌ Error creating tasks table:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async getAllTasks() {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          'SELECT * FROM tasks ORDER BY createdAt DESC',
          [],
          (tx, results) => {
            const tasks = [];
            for (let i = 0; i < results.rows.length; i++) {
              const task = results.rows.item(i);
              tasks.push({
                ...task,
                completed: Boolean(task.completed),
              });
            }
            resolve(tasks);
          },
          (error) => {
            console.error('❌ Error fetching tasks:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async getTaskById(id) {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          'SELECT * FROM tasks WHERE id = ?',
          [id],
          (tx, results) => {
            if (results.rows.length > 0) {
              const task = results.rows.item(0);
              resolve({
                ...task,
                completed: Boolean(task.completed),
              });
            } else {
              reject(new Error('Task not found'));
            }
          },
          (error) => {
            console.error('❌ Error fetching task:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async addTask(taskData) {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      const now = new Date().toISOString();
      const task = {
        title: taskData.title,
        description: taskData.description || '',
        priority: taskData.priority || 'medium',
        status: taskData.status || 'pending',
        completed: taskData.completed || false,
        dueDate: taskData.dueDate || null,
        createdAt: now,
        updatedAt: now,
        completedAt: null,
        category: taskData.category || '',
        tags: taskData.tags || '',
        location: taskData.location || '',
        reminder: taskData.reminder || null,
      };

      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          `INSERT INTO tasks (
            title, description, priority, status, completed, dueDate,
            createdAt, updatedAt, completedAt, category, tags, location, reminder
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            task.title,
            task.description,
            task.priority,
            task.status,
            task.completed ? 1 : 0,
            task.dueDate,
            task.createdAt,
            task.updatedAt,
            task.completedAt,
            task.category,
            task.tags,
            task.location,
            task.reminder,
          ],
          (tx, results) => {
            const newTask = {
              ...task,
              id: results.insertId,
            };
            console.log('✅ Task added successfully:', newTask.id);
            resolve(newTask);
          },
          (error) => {
            console.error('❌ Error adding task:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async updateTask(id, taskData) {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      const now = new Date().toISOString();
      const updateData = {
        ...taskData,
        updatedAt: now,
      };

      const fields = Object.keys(updateData);
      const values = Object.values(updateData);
      const setClause = fields.map(field => `${field} = ?`).join(', ');

      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          `UPDATE tasks SET ${setClause} WHERE id = ?`,
          [...values, id],
          (tx, results) => {
            if (results.rowsAffected > 0) {
              console.log('✅ Task updated successfully:', id);
              resolve({ id, ...updateData });
            } else {
              reject(new Error('Task not found'));
            }
          },
          (error) => {
            console.error('❌ Error updating task:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async deleteTask(id) {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          'DELETE FROM tasks WHERE id = ?',
          [id],
          (tx, results) => {
            if (results.rowsAffected > 0) {
              console.log('✅ Task deleted successfully:', id);
              resolve();
            } else {
              reject(new Error('Task not found'));
            }
          },
          (error) => {
            console.error('❌ Error deleting task:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async searchTasks(query) {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          `SELECT * FROM tasks 
           WHERE title LIKE ? OR description LIKE ? OR category LIKE ? OR tags LIKE ?
           ORDER BY createdAt DESC`,
          [`%${query}%`, `%${query}%`, `%${query}%`, `%${query}%`],
          (tx, results) => {
            const tasks = [];
            for (let i = 0; i < results.rows.length; i++) {
              const task = results.rows.item(i);
              tasks.push({
                ...task,
                completed: Boolean(task.completed),
              });
            }
            resolve(tasks);
          },
          (error) => {
            console.error('❌ Error searching tasks:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async getTasksByCategory(category) {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          'SELECT * FROM tasks WHERE category = ? ORDER BY createdAt DESC',
          [category],
          (tx, results) => {
            const tasks = [];
            for (let i = 0; i < results.rows.length; i++) {
              const task = results.rows.item(i);
              tasks.push({
                ...task,
                completed: Boolean(task.completed),
              });
            }
            resolve(tasks);
          },
          (error) => {
            console.error('❌ Error fetching tasks by category:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async getTasksByPriority(priority) {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          'SELECT * FROM tasks WHERE priority = ? ORDER BY createdAt DESC',
          [priority],
          (tx, results) => {
            const tasks = [];
            for (let i = 0; i < results.rows.length; i++) {
              const task = results.rows.item(i);
              tasks.push({
                ...task,
                completed: Boolean(task.completed),
              });
            }
            resolve(tasks);
          },
          (error) => {
            console.error('❌ Error fetching tasks by priority:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async getOverdueTasks() {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      const now = new Date().toISOString();
      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          'SELECT * FROM tasks WHERE dueDate < ? AND completed = 0 ORDER BY dueDate ASC',
          [now],
          (tx, results) => {
            const tasks = [];
            for (let i = 0; i < results.rows.length; i++) {
              const task = results.rows.item(i);
              tasks.push({
                ...task,
                completed: Boolean(task.completed),
              });
            }
            resolve(tasks);
          },
          (error) => {
            console.error('❌ Error fetching overdue tasks:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async getTaskStats() {
    await DatabaseService.waitForInitialization();
    return new Promise((resolve, reject) => {
      DatabaseService.db.transaction((tx) => {
        tx.executeSql(
          `SELECT 
            COUNT(*) as total,
            SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END) as completed,
            SUM(CASE WHEN completed = 0 THEN 1 ELSE 0 END) as pending,
            SUM(CASE WHEN priority = 'high' THEN 1 ELSE 0 END) as highPriority,
            SUM(CASE WHEN priority = 'medium' THEN 1 ELSE 0 END) as mediumPriority,
            SUM(CASE WHEN priority = 'low' THEN 1 ELSE 0 END) as lowPriority
           FROM tasks`,
          [],
          (tx, results) => {
            if (results.rows.length > 0) {
              const stats = results.rows.item(0);
              resolve({
                total: stats.total,
                completed: stats.completed,
                pending: stats.pending,
                highPriority: stats.highPriority,
                mediumPriority: stats.mediumPriority,
                lowPriority: stats.lowPriority,
              });
            } else {
              resolve({
                total: 0,
                completed: 0,
                pending: 0,
                highPriority: 0,
                mediumPriority: 0,
                lowPriority: 0,
              });
            }
          },
          (error) => {
            console.error('❌ Error fetching task stats:', error);
            reject(error);
          }
        );
      });
    });
  }

  static async testDatabase() {
    try {
      await DatabaseService.waitForInitialization();
      console.log('🧪 Testing database connection...');
      
      // Try a simple query
      const result = await new Promise((resolve, reject) => {
        DatabaseService.db.transaction((tx) => {
          tx.executeSql(
            'SELECT COUNT(*) as count FROM tasks',
            [],
            (tx, results) => {
              const count = results.rows.item(0).count;
              console.log('📊 Current task count:', count);
              resolve(count);
            },
            (error) => {
              console.error('❌ Database test failed:', error);
              reject(error);
            }
          );
        });
      });
      
      console.log('✅ Database test successful!');
      return result;
    } catch (error) {
      console.error('❌ Database test failed:', error);
      throw error;
    }
  }

  static async closeDatabase() {
    if (DatabaseService.db) {
      await DatabaseService.db.close();
      DatabaseService.db = null;
      console.log('✅ Database closed successfully');
    }
  }
}

export { DatabaseService };
