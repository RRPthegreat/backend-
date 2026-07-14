const fs = require('fs').promises;
const path = require('path');

const filesDir = path.join(__dirname, '../files');

// Ensure directory exists on load
const fsSync = require('fs');
if (!fsSync.existsSync(filesDir)) {
    fsSync.mkdirSync(filesDir);
}

class Task {
    /**
     * Read all task files (.txt) inside the files folder
     */
    static async getAll() {
        const files = await fs.readdir(filesDir);
        return files.filter(f => f.endsWith('.txt'));
    }

    /**
     * View/retrieve details for a specific task file
     */
    static async getByName(filename) {
        const safeName = path.basename(filename);
        const data = await fs.readFile(path.join(filesDir, safeName), 'utf-8');
        return {
            filename: safeName,
            title: safeName.replace('.txt', ''),
            details: data
        };
    }

    /**
     * Create a new task file
     */
    static async create(title, details) {
        const cleanTitle = title.trim();
        const filename = cleanTitle ? `${cleanTitle}.txt` : `task_${Date.now()}.txt`;
        await fs.writeFile(path.join(filesDir, filename), details || "", 'utf-8');
        return filename;
    }

    /**
     * Update task name & content details
     */
    static async update(previousFilename, newTitle, details) {
        const safePrevName = path.basename(previousFilename);
        const cleanNewTitle = newTitle.trim();
        const newFilename = cleanNewTitle ? `${cleanNewTitle}.txt` : safePrevName;

        const prevPath = path.join(filesDir, safePrevName);
        const newPath = path.join(filesDir, newFilename);

        await fs.writeFile(newPath, details || "", 'utf-8');

        if (safePrevName !== newFilename) {
            await fs.unlink(prevPath);
        }
        return newFilename;
    }

    /**
     * Delete a task file
     */
    static async delete(filename) {
        const safeName = path.basename(filename);
        await fs.unlink(path.join(filesDir, safeName));
    }
}

module.exports = Task;
