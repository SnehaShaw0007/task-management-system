package com.mario.main.service;
import java.util.List;
import com.mario.main.entity.Task;

public interface TaskService {
	Task saveTask(Task task);
	List<Task> getAllTasks();
	Task getTaskById(Long id);
	Task updateTask(Long id, Task task);
	void deleteTask(Long id);
}

/* Those methods will be provided by JpaRepository
 * _______________________________________________
 * create - save(E entity), saveAll(Iterable<E>entities)
 * update - save(E entity)
 * delete - deleteById(E entity), deleteAll()
 * read - findById(Id id), findAll(), findAllById(Iterable<Id> entities), count(), existById(Id id)
 * 
*/