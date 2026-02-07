package com.mario.main.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mario.main.entity.Task;
import com.mario.main.repository.TaskRepository;

@Service // This will tell our JpaRepository that, this is Service
public class TaskServiceImpl implements TaskService {
	
	@Autowired
	private TaskRepository taskRepository;
	
	
	@Override
	public Task saveTask(Task task) {
		return taskRepository.save(task);
	}

	@Override
	public List<Task> getAllTasks() {
		return taskRepository.findAll();
	}

	@Override
	public Task getTaskById(Long id) {
		return taskRepository.findById(id).orElse(null);
	}

	@Override
	public Task updateTask(Long id, Task newTask) {
		Task task = taskRepository.findById(id).orElse(null);
		if(task != null) {
			task.setTitle(newTask.getTitle());
			task.setDescription(newTask.getDescription());
			return taskRepository.save(task);
		}
		return null;
	}

	@Override
	public void deleteTask(Long id) {
		taskRepository.deleteById(id);
		
	}
	
}