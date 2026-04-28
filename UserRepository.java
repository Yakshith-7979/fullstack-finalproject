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

import com.reliefconnect.backend.entity.Request;
import com.reliefconnect.backend.repository.RequestRepository;

@RestController
@RequestMapping("/api/requests")
@CrossOrigin("*")
public class RequestController {

    @Autowired
    private RequestRepository requestRepository;

    @PostMapping
    public Request addRequest(@RequestBody Request request) {
        request.setStatus("Pending match");
        return requestRepository.save(request);
    }

    @GetMapping
    public List<Request> getAllRequests() {
        return requestRepository.findAll();
    }

    @PutMapping("/{id}")
    public Request updateRequest(@PathVariable Long id, @RequestBody Request request) {
        Request r = requestRepository.findById(id).orElseThrow();
        if (request.getStatus() != null) r.setStatus(request.getStatus());
        if (request.getRecipientName() != null) r.setRecipientName(request.getRecipientName());
        if (request.getFamilySize() != 0) r.setFamilySize(request.getFamilySize());
        if (request.getItemNeeded() != null) r.setItemNeeded(request.getItemNeeded());
        if (request.getCategory() != null) r.setCategory(request.getCategory());
        if (request.getQuantity() != 0) r.setQuantity(request.getQuantity());
        if (request.getUrgency() != null) r.setUrgency(request.getUrgency());
        if (request.getLocation() != null) r.setLocation(request.getLocation());
        if (request.getFeedback() != null) r.setFeedback(request.getFeedback());
        return requestRepository.save(r);
    }

    @DeleteMapping("/{id}")
    public void deleteRequest(@PathVariable Long id) {
        requestRepository.deleteById(id);
    }
}
