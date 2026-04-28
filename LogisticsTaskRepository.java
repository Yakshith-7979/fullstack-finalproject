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

import com.reliefconnect.backend.entity.Drive;
import com.reliefconnect.backend.repository.DriveRepository;

@RestController
@RequestMapping("/api/drives")
@CrossOrigin("*")
public class DriveController {

    @Autowired
    private DriveRepository driveRepository;

    @PostMapping
    public Drive createDrive(@RequestBody Drive drive) {
        drive.setStatus("Open");
        return driveRepository.save(drive);
    }

    @GetMapping
    public List<Drive> getAllDrives() {
        return driveRepository.findAll();
    }

    @PutMapping("/{id}")
    public Drive updateDrive(@PathVariable Long id, @RequestBody Drive drive) {
        Drive d = driveRepository.findById(id).orElseThrow();
        if (drive.getStatus() != null) d.setStatus(drive.getStatus());
        if (drive.getName() != null) d.setName(drive.getName());
        if (drive.getLocation() != null) d.setLocation(drive.getLocation());
        if (drive.getType() != null) d.setType(drive.getType());
        if (drive.getUrgency() != null) d.setUrgency(drive.getUrgency());
        if (drive.getStartDate() != null) d.setStartDate(drive.getStartDate());
        return driveRepository.save(d);
    }

    @DeleteMapping("/{id}")
    public void deleteDrive(@PathVariable Long id) {
        driveRepository.deleteById(id);
    }
}