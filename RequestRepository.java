package com.reliefconnect.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.reliefconnect.backend.entity.LogisticsTask;
import com.reliefconnect.backend.repository.LogisticsTaskRepository;

@RestController
@RequestMapping("/api/logistics")
@CrossOrigin("*")
public class LogisticsTaskController {

    @Autowired
    private LogisticsTaskRepository logisticsTaskRepository;

    @PostMapping
    public LogisticsTask createTask(@RequestBody LogisticsTask task) {
        task.setStatus("Scheduled");
        return logisticsTaskRepository.save(task);
    }

    @GetMapping
    public List<LogisticsTask> getAllTasks() {
        return logisticsTaskRepository.findAll();
    }

    @PutMapping("/{id}")
    public LogisticsTask updateTask(@PathVariable Long id, @RequestBody LogisticsTask task) {
        LogisticsTask t = logisticsTaskRepository.findById(id).orElseThrow();
        if (task.getStatus() != null) t.setStatus(task.getStatus());
        if (task.getTaskType() != null) t.setTaskType(task.getTaskType());
        if (task.getRelatedType() != null) t.setRelatedType(task.getRelatedType());
        if (task.getRelatedId() != null) t.setRelatedId(task.getRelatedId());
        if (task.getVehicleNumber() != null) t.setVehicleNumber(task.getVehicleNumber());
        if (task.getCoordinatorName() != null) t.setCoordinatorName(task.getCoordinatorName());
        if (task.getEta() != null) t.setEta(task.getEta());
        return logisticsTaskRepository.save(t);
    }

    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable Long id) {
        logisticsTaskRepository.deleteById(id);
    }
}
